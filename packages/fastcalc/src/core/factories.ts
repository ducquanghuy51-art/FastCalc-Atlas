import { FastCalcError, FASTCALC_ERROR_CODES } from '../errors/index.js';
import {
  compileExpression,
  extractVariables,
  parseExpression,
} from '../internal/parser/index.js';
import { deepFreeze } from '../internal/utils/freeze.js';
import {
  assertPlainObject,
  rejectUnknownKeys,
  validateFinite,
  validateId,
  validateRange,
} from '../internal/validation/index.js';
import type { BaseEntity, ContextStore, CoreEntityKind, Identifier, Point2D } from '../types/index.js';
import { defaultContext } from './context.js';

let autoIdCounter = 0;

function nextAutoId(prefix: string): Identifier {
  autoIdCounter += 1;
  return `${prefix}_${autoIdCounter}`;
}

function registerIfIdProvided<T extends BaseEntity<CoreEntityKind>>(
  entity: T,
  providedId: Identifier | undefined,
  ctx: ContextStore<BaseEntity<CoreEntityKind>>,
): T {
  const frozen = deepFreeze(entity) as T;
  if (providedId !== undefined) {
    return ctx.register(frozen) as T;
  }
  return frozen;
}

function validateParamsMap(
  params: unknown,
  operation: string,
): Readonly<Record<string, number>> {
  if (params === undefined) return deepFreeze({});
  assertPlainObject(params, operation);
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(params)) {
    out[k] = validateFinite(v, operation, `params.${k}`);
  }
  return deepFreeze(out);
}

export type ScalarFn = (x: number, params?: Readonly<Record<string, number>>) => number;

function toEvaluator(
  exprOrFn: string | ScalarFn,
  varName: string,
  baseParams: Readonly<Record<string, number>>,
  operation: string,
): { readonly expr: string | undefined; readonly fn: ScalarFn } {
  if (typeof exprOrFn === 'function') {
    return {
      expr: undefined,
      fn: (x: number, overrideParams?: Readonly<Record<string, number>>) =>
        exprOrFn(x, overrideParams ? { ...baseParams, ...overrideParams } : baseParams),
    };
  }
  if (typeof exprOrFn === 'string') {
    const compiled = compileExpression(exprOrFn);
    return {
      expr: exprOrFn.trim(),
      fn: (x: number, overrideParams?: Readonly<Record<string, number>>) =>
        compiled(overrideParams ? { ...baseParams, ...overrideParams, [varName]: x } : { ...baseParams, [varName]: x }),
    };
  }
  throw new FastCalcError(
    FASTCALC_ERROR_CODES.INVALID_INPUT,
    operation,
    'Expected a math expression string or evaluator function.',
  );
}

// ============================================================================
// Entity Interfaces
// ============================================================================

export interface FunctionEntity extends BaseEntity<'function'> {
  readonly expr?: string | undefined;
  readonly variable: string;
  readonly params: Readonly<Record<string, number>>;
  readonly domain?: readonly [number, number] | undefined;
  readonly evaluate: ScalarFn;
}

export interface PiecewiseBranch {
  readonly condition?: ((x: number) => boolean) | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly expr?: string | undefined;
  readonly evaluate: ScalarFn;
}

export interface PiecewiseEntity extends BaseEntity<'piecewise'> {
  readonly branches: readonly PiecewiseBranch[];
  readonly evaluate: ScalarFn;
}

export interface ParametricEntity extends BaseEntity<'parametric'> {
  readonly xExpr?: string | undefined;
  readonly yExpr?: string | undefined;
  readonly tRange: readonly [number, number];
  readonly params: Readonly<Record<string, number>>;
  readonly evaluate: (t: number, params?: Readonly<Record<string, number>>) => Point2D;
}

export interface PolarEntity extends BaseEntity<'polar'> {
  readonly rExpr?: string | undefined;
  readonly thetaRange: readonly [number, number];
  readonly params: Readonly<Record<string, number>>;
  readonly evaluateRadius: ScalarFn;
  readonly evaluate: (theta: number, params?: Readonly<Record<string, number>>) => Point2D;
}

export interface ImplicitEntity extends BaseEntity<'implicit'> {
  readonly expr?: string | undefined;
  readonly params: Readonly<Record<string, number>>;
  readonly bounds: Readonly<{ x: readonly [number, number]; y: readonly [number, number] }>;
  readonly evaluate: (x: number, y: number, params?: Readonly<Record<string, number>>) => number;
}

export type ConicType = 'circle' | 'ellipse' | 'hyperbola' | 'parabola' | 'general';

export interface ConicEntity extends BaseEntity<'conic'> {
  readonly conicType: ConicType;
  readonly coeffs: Readonly<{ A: number; B: number; C: number; D: number; E: number; F: number }>;
  readonly center?: Point2D | undefined;
  readonly a?: number | undefined;
  readonly b?: number | undefined;
  readonly radius?: number | undefined;
  readonly p?: number | undefined;
  readonly evaluate: (x: number, y: number) => number;
}

export interface PolylineEntity extends BaseEntity<'polyline'> {
  readonly points: readonly Point2D[];
  readonly closed: boolean;
}

export interface SplineEntity extends BaseEntity<'spline'> {
  readonly points: readonly Point2D[];
  readonly tension: number;
  readonly closed: boolean;
  readonly evaluate: (t: number) => Point2D;
}

// ============================================================================
// 2a: Core Entity Factories (8)
// ============================================================================

export interface CreateFunctionOptions {
  readonly id?: Identifier | undefined;
  readonly variable?: string | undefined;
  readonly params?: Readonly<Record<string, number>> | undefined;
  readonly domain?: readonly [number, number] | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createFunction(
  exprOrFn: string | ScalarFn,
  options: CreateFunctionOptions = {},
): FunctionEntity {
  assertPlainObject(options, 'createFunction');
  rejectUnknownKeys(
    options,
    ['id', 'variable', 'params', 'domain', 'context', 'meta'],
    'createFunction',
  );
  const id = options.id !== undefined ? validateId(options.id, 'createFunction') : nextAutoId('fn');
  const variable = options.variable ?? 'x';
  const params = validateParamsMap(options.params, 'createFunction');
  const domain = options.domain !== undefined ? validateRange(options.domain, 'createFunction') : undefined;
  const { expr, fn } = toEvaluator(exprOrFn, variable, params, 'createFunction');
  const ctx = options.context ?? defaultContext;

  const entity: FunctionEntity = {
    kind: 'function',
    id,
    expr,
    variable,
    params,
    domain,
    evaluate: fn,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface PiecewiseBranchInput {
  readonly condition?: ((x: number) => boolean) | undefined;
  readonly range?: readonly [number, number] | undefined;
  readonly expr: string | ScalarFn;
}

export interface CreatePiecewiseOptions {
  readonly id?: Identifier | undefined;
  readonly params?: Readonly<Record<string, number>> | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createPiecewise(
  branches: readonly PiecewiseBranchInput[],
  options: CreatePiecewiseOptions = {},
): PiecewiseEntity {
  assertPlainObject(options, 'createPiecewise');
  rejectUnknownKeys(options, ['id', 'params', 'context', 'meta'], 'createPiecewise');
  if (!Array.isArray(branches) || branches.length === 0) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'createPiecewise',
      'Piecewise function requires at least one branch.',
    );
  }
  const id = options.id !== undefined ? validateId(options.id, 'createPiecewise') : nextAutoId('pw');
  const params = validateParamsMap(options.params, 'createPiecewise');
  const ctx = options.context ?? defaultContext;

  const compiledBranches: PiecewiseBranch[] = branches.map((b, idx) => {
    const raw: unknown = b;
    assertPlainObject(raw, 'createPiecewise');
    rejectUnknownKeys(raw, ['condition', 'range', 'expr'], 'createPiecewise');
    const brInput = b;
    const range = brInput.range !== undefined ? validateRange(brInput.range, 'createPiecewise') : undefined;
    if (brInput.condition === undefined && range === undefined) {
      throw new FastCalcError(
        FASTCALC_ERROR_CODES.MISSING_FIELD,
        'createPiecewise',
        `Branch ${idx} must specify either "condition" or "range".`,
      );
    }
    const { expr, fn } = toEvaluator(brInput.expr, 'x', params, 'createPiecewise');
    return {
      condition: brInput.condition,
      range,
      expr,
      evaluate: fn,
    };
  });

  const evaluate: ScalarFn = (x, overrideParams) => {
    for (let i = 0; i < compiledBranches.length; i += 1) {
      const br = compiledBranches[i];
      if (!br) continue;
      const inRange = br.range ? x >= br.range[0] && x <= br.range[1] : true;
      const condOk = br.condition ? br.condition(x) : true;
      if (inRange && condOk) {
        return br.evaluate(x, overrideParams);
      }
    }
    return Number.NaN;
  };

  const entity: PiecewiseEntity = {
    kind: 'piecewise',
    id,
    branches: compiledBranches,
    evaluate,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreateParametricOptions {
  readonly id?: Identifier | undefined;
  readonly tRange?: readonly [number, number] | undefined;
  readonly params?: Readonly<Record<string, number>> | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createParametric(
  xExprOrFn: string | ScalarFn,
  yExprOrFn: string | ScalarFn,
  options: CreateParametricOptions = {},
): ParametricEntity {
  assertPlainObject(options, 'createParametric');
  rejectUnknownKeys(options, ['id', 'tRange', 'params', 'context', 'meta'], 'createParametric');
  const id = options.id !== undefined ? validateId(options.id, 'createParametric') : nextAutoId('param');
  const params = validateParamsMap(options.params, 'createParametric');
  const tRange = options.tRange !== undefined ? validateRange(options.tRange, 'createParametric') : ([0, 2 * Math.PI] as const);
  const xEval = toEvaluator(xExprOrFn, 't', params, 'createParametric');
  const yEval = toEvaluator(yExprOrFn, 't', params, 'createParametric');
  const ctx = options.context ?? defaultContext;

  const entity: ParametricEntity = {
    kind: 'parametric',
    id,
    xExpr: xEval.expr,
    yExpr: yEval.expr,
    tRange,
    params,
    evaluate: (t, overrideParams) =>
      Object.freeze([xEval.fn(t, overrideParams), yEval.fn(t, overrideParams)] as const),
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreatePolarOptions {
  readonly id?: Identifier | undefined;
  readonly thetaRange?: readonly [number, number] | undefined;
  readonly params?: Readonly<Record<string, number>> | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createPolar(
  rExprOrFn: string | ScalarFn,
  options: CreatePolarOptions = {},
): PolarEntity {
  assertPlainObject(options, 'createPolar');
  rejectUnknownKeys(options, ['id', 'thetaRange', 'params', 'context', 'meta'], 'createPolar');
  const id = options.id !== undefined ? validateId(options.id, 'createPolar') : nextAutoId('polar');
  const params = validateParamsMap(options.params, 'createPolar');
  const thetaRange = options.thetaRange !== undefined ? validateRange(options.thetaRange, 'createPolar') : ([0, 2 * Math.PI] as const);
  const rEval = toEvaluator(rExprOrFn, 't', params, 'createPolar');
  const ctx = options.context ?? defaultContext;

  const entity: PolarEntity = {
    kind: 'polar',
    id,
    rExpr: rEval.expr,
    thetaRange,
    params,
    evaluateRadius: rEval.fn,
    evaluate: (theta, overrideParams) => {
      const r = rEval.fn(theta, overrideParams);
      return Object.freeze([r * Math.cos(theta), r * Math.sin(theta)] as const);
    },
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreateImplicitOptions {
  readonly id?: Identifier | undefined;
  readonly params?: Readonly<Record<string, number>> | undefined;
  readonly bounds?: Readonly<{ x: readonly [number, number]; y: readonly [number, number] }> | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createImplicit(
  exprOrFn: string | ((x: number, y: number, params?: Readonly<Record<string, number>>) => number),
  options: CreateImplicitOptions = {},
): ImplicitEntity {
  assertPlainObject(options, 'createImplicit');
  rejectUnknownKeys(options, ['id', 'params', 'bounds', 'context', 'meta'], 'createImplicit');
  const id = options.id !== undefined ? validateId(options.id, 'createImplicit') : nextAutoId('imp');
  const params = validateParamsMap(options.params, 'createImplicit');
  const bounds = options.bounds
    ? {
        x: validateRange(options.bounds.x, 'createImplicit'),
        y: validateRange(options.bounds.y, 'createImplicit'),
      }
    : { x: [-5, 5] as const, y: [-5, 5] as const };
  const ctx = options.context ?? defaultContext;

  let expr: string | undefined;
  let evaluate: (x: number, y: number, overrideParams?: Readonly<Record<string, number>>) => number;
  if (typeof exprOrFn === 'function') {
    evaluate = (x, y, overrideParams) =>
      exprOrFn(x, y, overrideParams ? { ...params, ...overrideParams } : params);
  } else if (typeof exprOrFn === 'string') {
    expr = exprOrFn.trim();
    const compiled = compileExpression(expr);
    evaluate = (x, y, overrideParams) =>
      compiled(overrideParams ? { ...params, ...overrideParams, x, y } : { ...params, x, y });
  } else {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'createImplicit',
      'Expected an expression string or function (x, y) => number.',
    );
  }

  const entity: ImplicitEntity = {
    kind: 'implicit',
    id,
    expr,
    params,
    bounds,
    evaluate,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreateConicSpec {
  readonly type?: ConicType | undefined;
  readonly center?: Point2D | undefined;
  readonly radius?: number | undefined;
  readonly a?: number | undefined;
  readonly b?: number | undefined;
  readonly p?: number | undefined;
  readonly coeffs?: Readonly<{ A?: number; B?: number; C?: number; D?: number; E?: number; F?: number }> | undefined;
}

export interface CreateConicOptions {
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createConic(
  spec: CreateConicSpec,
  options: CreateConicOptions = {},
): ConicEntity {
  assertPlainObject(spec, 'createConic');
  assertPlainObject(options, 'createConic');
  rejectUnknownKeys(options, ['id', 'context', 'meta'], 'createConic');
  rejectUnknownKeys(
    spec,
    ['type', 'center', 'radius', 'a', 'b', 'p', 'coeffs'],
    'createConic',
  );
  const id = options.id !== undefined ? validateId(options.id, 'createConic') : nextAutoId('conic');
  const ctx = options.context ?? defaultContext;

  const conicType: ConicType = spec.type ?? (spec.coeffs ? 'general' : spec.radius !== undefined ? 'circle' : 'ellipse');
  const cx = spec.center ? validateFinite(spec.center[0], 'createConic', 'center[0]') : 0;
  const cy = spec.center ? validateFinite(spec.center[1], 'createConic', 'center[1]') : 0;

  let A = 0;
  let B = 0;
  let C = 0;
  let D = 0;
  let E = 0;
  let F = 0;

  if (spec.coeffs) {
    A = spec.coeffs.A !== undefined ? validateFinite(spec.coeffs.A, 'createConic', 'coeffs.A') : 0;
    B = spec.coeffs.B !== undefined ? validateFinite(spec.coeffs.B, 'createConic', 'coeffs.B') : 0;
    C = spec.coeffs.C !== undefined ? validateFinite(spec.coeffs.C, 'createConic', 'coeffs.C') : 0;
    D = spec.coeffs.D !== undefined ? validateFinite(spec.coeffs.D, 'createConic', 'coeffs.D') : 0;
    E = spec.coeffs.E !== undefined ? validateFinite(spec.coeffs.E, 'createConic', 'coeffs.E') : 0;
    F = spec.coeffs.F !== undefined ? validateFinite(spec.coeffs.F, 'createConic', 'coeffs.F') : 0;
  } else if (conicType === 'circle') {
    const r = validateFinite(spec.radius ?? 1, 'createConic', 'radius');
    if (r <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Circle radius must be > 0.');
    }
    A = 1;
    C = 1;
    D = -2 * cx;
    E = -2 * cy;
    F = cx * cx + cy * cy - r * r;
  } else if (conicType === 'ellipse') {
    const a = validateFinite(spec.a ?? 2, 'createConic', 'a');
    const b = validateFinite(spec.b ?? 1, 'createConic', 'b');
    if (a <= 0 || b <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Ellipse semi-axes a, b must be > 0.');
    }
    A = 1 / (a * a);
    C = 1 / (b * b);
    D = -2 * cx * A;
    E = -2 * cy * C;
    F = cx * cx * A + cy * cy * C - 1;
  } else if (conicType === 'hyperbola') {
    const a = validateFinite(spec.a ?? 1, 'createConic', 'a');
    const b = validateFinite(spec.b ?? 1, 'createConic', 'b');
    if (a <= 0 || b <= 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Hyperbola semi-axes a, b must be > 0.');
    }
    A = 1 / (a * a);
    C = -1 / (b * b);
    D = -2 * cx * A;
    E = -2 * cy * C;
    F = cx * cx * A + cy * cy * C - 1;
  } else if (conicType === 'parabola') {
    const p = validateFinite(spec.p ?? 1, 'createConic', 'p');
    if (p === 0) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createConic', 'Parabola parameter p must be non-zero.');
    }
    // (x - cx)^2 = 4p(y - cy) => x^2 - 2*cx*x - 4p*y + cx^2 + 4p*cy = 0
    A = 1;
    D = -2 * cx;
    E = -4 * p;
    F = cx * cx + 4 * p * cy;
  }

  const entity: ConicEntity = {
    kind: 'conic',
    id,
    conicType,
    coeffs: { A, B, C, D, E, F },
    center: [cx, cy],
    a: spec.a,
    b: spec.b,
    radius: spec.radius,
    p: spec.p,
    evaluate: (x, y) => A * x * x + B * x * y + C * y * y + D * x + E * y + F,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreatePolylineOptions {
  readonly id?: Identifier | undefined;
  readonly closed?: boolean | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createPolyline(
  points: readonly Point2D[],
  options: CreatePolylineOptions = {},
): PolylineEntity {
  assertPlainObject(options, 'createPolyline');
  rejectUnknownKeys(options, ['id', 'closed', 'context', 'meta'], 'createPolyline');
  if (!Array.isArray(points) || points.length < 2) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'createPolyline',
      'Polyline requires at least 2 points.',
    );
  }
  const cleanPoints: Point2D[] = points.map((pt, i) => {
    if (!Array.isArray(pt) || pt.length !== 2) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createPolyline', `Invalid point at index ${i}.`);
    }
    return [validateFinite(pt[0], 'createPolyline', `points[${i}][0]`), validateFinite(pt[1], 'createPolyline', `points[${i}][1]`)] as const;
  });

  const id = options.id !== undefined ? validateId(options.id, 'createPolyline') : nextAutoId('poly');
  const ctx = options.context ?? defaultContext;

  const entity: PolylineEntity = {
    kind: 'polyline',
    id,
    points: cleanPoints,
    closed: options.closed ?? false,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreateSplineOptions {
  readonly id?: Identifier | undefined;
  readonly tension?: number | undefined;
  readonly closed?: boolean | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

export function createSpline(
  points: readonly Point2D[],
  options: CreateSplineOptions = {},
): SplineEntity {
  assertPlainObject(options, 'createSpline');
  rejectUnknownKeys(options, ['id', 'tension', 'closed', 'context', 'meta'], 'createSpline');
  if (!Array.isArray(points) || points.length < 2) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'createSpline',
      'Spline requires at least 2 control points.',
    );
  }
  const cleanPoints: Point2D[] = points.map((pt, i) => {
    if (!Array.isArray(pt) || pt.length !== 2) {
      throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'createSpline', `Invalid point at index ${i}.`);
    }
    return [validateFinite(pt[0], 'createSpline', `points[${i}][0]`), validateFinite(pt[1], 'createSpline', `points[${i}][1]`)] as const;
  });
  const tension = options.tension !== undefined ? validateFinite(options.tension, 'createSpline', 'tension') : 0.5;
  const closed = options.closed ?? false;
  const id = options.id !== undefined ? validateId(options.id, 'createSpline') : nextAutoId('spline');
  const ctx = options.context ?? defaultContext;

  // Catmull-Rom interpolation for t in [0, 1]
  const evaluate = (t: number): Point2D => {
    const clamped = Math.max(0, Math.min(1, t));
    const n = cleanPoints.length;
    const segCount = closed ? n : n - 1;
    const scaled = clamped * segCount;
    const seg = Math.min(segCount - 1, Math.floor(scaled));
    const u = scaled - seg;

    const getPt = (idx: number): Point2D => {
      if (closed) {
        return cleanPoints[((idx % n) + n) % n]!;
      }
      return cleanPoints[Math.max(0, Math.min(n - 1, idx))]!;
    };

    const p0 = getPt(seg - 1);
    const p1 = getPt(seg);
    const p2 = getPt(seg + 1);
    const p3 = getPt(seg + 2);

    const u2 = u * u;
    const u3 = u2 * u;
    const s = tension;

    const interp = (v0: number, v1: number, v2: number, v3: number): number => {
      const m1 = s * (v2 - v0);
      const m2 = s * (v3 - v1);
      return (2 * u3 - 3 * u2 + 1) * v1 + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * v2 + (u3 - u2) * m2;
    };

    return Object.freeze([interp(p0[0], p1[0], p2[0], p3[0]), interp(p0[1], p1[1], p2[1], p3[1])] as const);
  };

  const entity: SplineEntity = {
    kind: 'spline',
    id,
    points: cleanPoints,
    tension,
    closed,
    evaluate,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

// ============================================================================
// 2b: Derived Function Factories (4)
// ============================================================================

function resolveScalarFn(
  target: string | ScalarFn | FunctionEntity | PiecewiseEntity,
  operation: string,
): { readonly fn: ScalarFn; readonly params: Readonly<Record<string, number>> } {
  if (typeof target === 'function') {
    return { fn: target, params: {} };
  }
  if (typeof target === 'string') {
    const compiled = compileExpression(target);
    return { fn: (x, p) => compiled(p ? { ...p, x } : { x }), params: {} };
  }
  if (target && typeof target === 'object' && 'evaluate' in target && typeof target.evaluate === 'function') {
    const params = 'params' in target && target.params ? target.params : {};
    return { fn: target.evaluate as ScalarFn, params };
  }
  throw new FastCalcError(
    FASTCALC_ERROR_CODES.INVALID_INPUT,
    operation,
    'Expected a function expression, callback, or FunctionEntity/PiecewiseEntity.',
  );
}

function simpsonIntegrate(fn: (x: number) => number, a: number, b: number, n = 200): number {
  if (a === b) return 0;
  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const steps = n % 2 === 0 ? n : n + 1;
  const h = (hi - lo) / steps;
  let sum = fn(lo) + fn(hi);
  for (let i = 1; i < steps; i += 1) {
    const x = lo + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * fn(x);
  }
  return sign * (sum * h) / 3;
}

export interface CreateAccumulationOptions {
  readonly id?: Identifier | undefined;
  readonly lowerBound?: number | undefined;
  readonly steps?: number | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

/** Create an accumulation function entity A(x) = ∫_a^x f(t) dt. */
export function createAccumulation(
  integrand: string | ScalarFn | FunctionEntity | PiecewiseEntity,
  options: CreateAccumulationOptions = {},
): FunctionEntity {
  assertPlainObject(options, 'createAccumulation');
  rejectUnknownKeys(options, ['id', 'lowerBound', 'steps', 'context', 'meta'], 'createAccumulation');
  const a = options.lowerBound !== undefined ? validateFinite(options.lowerBound, 'createAccumulation', 'lowerBound') : 0;
  const steps = options.steps !== undefined ? Math.max(10, Math.round(validateFinite(options.steps, 'createAccumulation', 'steps'))) : 200;
  const { fn, params } = resolveScalarFn(integrand, 'createAccumulation');
  const id = options.id !== undefined ? validateId(options.id, 'createAccumulation') : nextAutoId('accum');
  const ctx = options.context ?? defaultContext;

  const entity: FunctionEntity = {
    kind: 'function',
    id,
    variable: 'x',
    params,
    evaluate: (x, overrideParams) => simpsonIntegrate((t) => fn(t, overrideParams), a, x, steps),
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface CreateCompositeOptions {
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

/** Create a composite function entity (f ∘ g)(x) = f(g(x)). */
export function createComposite(
  outer: string | ScalarFn | FunctionEntity | PiecewiseEntity,
  inner: string | ScalarFn | FunctionEntity | PiecewiseEntity,
  options: CreateCompositeOptions = {},
): FunctionEntity {
  assertPlainObject(options, 'createComposite');
  rejectUnknownKeys(options, ['id', 'context', 'meta'], 'createComposite');
  const f = resolveScalarFn(outer, 'createComposite');
  const g = resolveScalarFn(inner, 'createComposite');
  const id = options.id !== undefined ? validateId(options.id, 'createComposite') : nextAutoId('comp');
  const ctx = options.context ?? defaultContext;

  const entity: FunctionEntity = {
    kind: 'function',
    id,
    variable: 'x',
    params: deepFreeze({ ...g.params, ...f.params }),
    evaluate: (x, overrideParams) => f.fn(g.fn(x, overrideParams), overrideParams),
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export type TransformKind = 'absY' | 'absX';

export interface CreateTransformOptions {
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

/** Create a transformed function entity: absY -> |f(x)|, absX -> f(|x|). */
export function createTransform(
  target: string | ScalarFn | FunctionEntity | PiecewiseEntity,
  transform: TransformKind,
  options: CreateTransformOptions = {},
): FunctionEntity {
  assertPlainObject(options, 'createTransform');
  rejectUnknownKeys(options, ['id', 'context', 'meta'], 'createTransform');
  if (transform !== 'absY' && transform !== 'absX') {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_OPTION,
      'createTransform',
      `Transform must be "absY" or "absX" (received "${String(transform)}").`,
    );
  }
  const base = resolveScalarFn(target, 'createTransform');
  const id = options.id !== undefined ? validateId(options.id, 'createTransform') : nextAutoId('tr');
  const ctx = options.context ?? defaultContext;

  const entity: FunctionEntity = {
    kind: 'function',
    id,
    variable: 'x',
    params: base.params,
    evaluate:
      transform === 'absY'
        ? (x, p) => Math.abs(base.fn(x, p))
        : (x, p) => base.fn(Math.abs(x), p),
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

export interface DerivePiecewiseBranchOptions {
  readonly id?: Identifier | undefined;
  readonly context?: ContextStore<BaseEntity<CoreEntityKind>> | undefined;
  readonly meta?: Readonly<Record<string, unknown>> | undefined;
}

/** Extract a single branch from a PiecewiseEntity as a standalone FunctionEntity. */
export function derivePiecewiseBranch(
  piecewise: PiecewiseEntity,
  branchIndex: number,
  options: DerivePiecewiseBranchOptions = {},
): FunctionEntity {
  assertPlainObject(options, 'derivePiecewiseBranch');
  rejectUnknownKeys(options, ['id', 'context', 'meta'], 'derivePiecewiseBranch');
  if (!piecewise || piecewise.kind !== 'piecewise') {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.WRONG_KIND,
      'derivePiecewiseBranch',
      'Expected a PiecewiseEntity.',
    );
  }
  const idx = Math.trunc(validateFinite(branchIndex, 'derivePiecewiseBranch', 'branchIndex'));
  const branch = piecewise.branches[idx];
  if (!branch) {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.NOT_FOUND,
      'derivePiecewiseBranch',
      `Branch index ${branchIndex} is out of bounds.`,
    );
  }
  const id = options.id !== undefined ? validateId(options.id, 'derivePiecewiseBranch') : nextAutoId('branch');
  const ctx = options.context ?? defaultContext;

  const entity: FunctionEntity = {
    kind: 'function',
    id,
    expr: branch.expr,
    variable: 'x',
    params: deepFreeze({}),
    domain: branch.range,
    evaluate: branch.evaluate,
    meta: options.meta,
  };
  return registerIfIdProvided(entity, options.id, ctx);
}

// ============================================================================
// 2c: Parameter Derivation (1)
// ============================================================================

export interface DerivedParamsResult {
  readonly names: readonly string[];
  readonly values: Readonly<Record<string, number>>;
  readonly unbound: readonly string[];
}

/** Derive parameter names and bound/unbound status from an expression or entity. */
export function deriveParams(
  target: string | FunctionEntity | ParametricEntity | PolarEntity | ImplicitEntity,
  provided: Readonly<Record<string, number>> = {},
  excludeVars: readonly string[] = ['x', 'y', 't'],
): DerivedParamsResult {
  assertPlainObject(provided, 'deriveParams');
  const excluded = new Set(excludeVars);
  let exprList: string[] = [];
  let baseParams: Readonly<Record<string, number>> = {};

  if (typeof target === 'string') {
    exprList = [target];
  } else if (target && typeof target === 'object') {
    if ('params' in target && target.params) {
      baseParams = target.params;
    }
    if ('expr' in target && typeof target.expr === 'string') {
      exprList.push(target.expr);
    }
    if ('xExpr' in target && typeof target.xExpr === 'string') {
      exprList.push(target.xExpr);
    }
    if ('yExpr' in target && typeof target.yExpr === 'string') {
      exprList.push(target.yExpr);
    }
    if ('rExpr' in target && typeof target.rExpr === 'string') {
      exprList.push(target.rExpr);
    }
  } else {
    throw new FastCalcError(
      FASTCALC_ERROR_CODES.INVALID_INPUT,
      'deriveParams',
      'Expected an expression string or entity.',
    );
  }

  const found = new Set<string>();
  for (const expr of exprList) {
    const ast = parseExpression(expr);
    for (const v of extractVariables(ast)) {
      if (!excluded.has(v)) found.add(v);
    }
  }
  for (const k of Object.keys(baseParams)) {
    if (!excluded.has(k)) found.add(k);
  }

  const merged: Record<string, number> = { ...baseParams };
  for (const [k, v] of Object.entries(provided)) {
    merged[k] = validateFinite(v, 'deriveParams', `provided.${k}`);
  }

  const names = [...found];
  const unbound = names.filter((n) => merged[n] === undefined);

  return deepFreeze({
    names,
    values: merged,
    unbound,
  });
}

// ============================================================================
// 6: Number Formatting (1)
// ============================================================================

export interface FormatNumberOptions {
  readonly decimals?: number | undefined;
  readonly trimTrailingZeros?: boolean | undefined;
  readonly locale?: 'vi' | 'en' | undefined;
}

/** Format a number cleanly, normalizing -0 to 0 and handling non-finite values. */
export function formatNumber(value: number, options: FormatNumberOptions = {}): string {
  assertPlainObject(options, 'formatNumber');
  rejectUnknownKeys(options, ['decimals', 'trimTrailingZeros', 'locale'], 'formatNumber');

  if (typeof value !== 'number') {
    throw new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'formatNumber', 'Value must be a number.');
  }
  if (Number.isNaN(value)) return 'NaN';
  if (value === Infinity) return '∞';
  if (value === -Infinity) return '-∞';

  const normalized = Math.abs(value) < 1e-15 ? 0 : value;
  const decimals = options.decimals !== undefined ? Math.max(0, Math.min(15, Math.trunc(validateFinite(options.decimals, 'formatNumber', 'decimals')))) : 6;
  const trim = options.trimTrailingZeros ?? true;

  let formatted = normalized.toFixed(decimals);
  if (trim && formatted.includes('.')) {
    formatted = formatted.replace(/\.?0+$/, '');
  }
  if (formatted === '-0') formatted = '0';

  if (options.locale === 'vi') {
    formatted = formatted.replace('.', ',');
  }
  return formatted;
}
