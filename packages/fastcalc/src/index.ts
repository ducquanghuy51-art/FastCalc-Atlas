export {
  VERSION,
  VERSION_DATE,
  requireVersion,
  configureGlobal,
  getGlobalSetup,
} from './core/config.js';
export { FastCalcContext, createContext, defaultContext } from './core/context.js';
export * from './core/factories.js';
export * from './compute/index.js';
export {
  encodeJson,
  decodeJson,
  exportTable,
  exportDelimited,
  buildVariationModel,
  buildSignTable,
  buildPiecewiseTable,
  type VariationModel,
} from './serialization/index.js';
export {
  parseExpression,
  evaluateAst,
  compileExpression,
  extractVariables,
  MAX_EXPRESSION_LENGTH,
  MAX_AST_DEPTH,
  type ExprNode,
} from './internal/parser/index.js';
export {
  FastCalcError,
  FASTCALC_ERROR_CODES,
  isFastCalcError,
  isFastCalcErrorCode,
} from './errors/index.js';
export { buildScene, createSceneBuilder } from './ir/index.js';
export { renderSvg, SvgDriver } from './drivers/svg/index.js';
export { renderCanvas, CanvasDriver } from './drivers/canvas/index.js';
export type * from './types/index.js';
