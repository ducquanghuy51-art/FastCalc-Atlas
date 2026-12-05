import type { JsLibrary } from '../../types/atlas';

export const fastcalcLibrary: JsLibrary = {
  "id": "fastcalc",
  "name": "FastCalc",
  "packageName": "fastcalc",
  "version": "2.0.0",
  "description": "Giải tích hàm số thực (đạo hàm, tích phân, giới hạn, ODE, Taylor) và đồ họa toán học đa driver (SVG, Canvas).",
  "majorGroups": [
    {
      "id": "fastcalc-pillar-config",
      "scope": "public",
      "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
      "description": "Khởi tạo workspace/context/registry, phiên bản và cấu hình toàn cục.",
      "groups": [
        {
          "id": "fastcalc-config-context",
          "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
          "description": "Khởi tạo workspace/context/registry, phiên bản, cấu hình và metadata.",
          "items": [
            {
              "id": "fastcalc-configureglobal",
              "groupId": "fastcalc-config-context",
              "name": "configureGlobal",
              "title": "configureGlobal (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastcalc';\n\nconst updated = configureGlobal({ theme: 'nordic-textbook', tolerance: 1e-7 });\nreturn { appliedTheme: updated.theme, tolerance: getGlobalSetup().tolerance };"
            },
            {
              "id": "fastcalc-createcontext",
              "groupId": "fastcalc-config-context",
              "name": "createContext",
              "title": "createContext (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createContext, createFunction, computeDomain } from 'fastcalc';\n\nconst calcCtx = createContext({ locale: 'vi' });\nconst fn = createFunction('sqrt(x - 2)', { id: 'ctxSqrt', context: calcCtx });\nconst dom = computeDomain(fn, { range: [0, 8] });\nreturn { id: fn.id, intervals: dom.intervals, contextType: calcCtx.constructor.name };"
            },
            {
              "id": "fastcalc-defaultcontext",
              "groupId": "fastcalc-config-context",
              "name": "defaultContext",
              "title": "defaultContext (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { defaultContext, createFunction } from 'fastcalc';\n\nconst fn = createFunction('x^2 - 4*x + 3', { id: 'defQuad', context: defaultContext });\nreturn { registeredId: fn.id, hasDefault: defaultContext.has('defQuad') };"
            },
            {
              "id": "fastcalc-fastcalccontext",
              "groupId": "fastcalc-config-context",
              "name": "FastCalcContext",
              "title": "Khởi tạo ngữ cảnh giải tích FastCalcContext",
              "kind": "class",
              "subpath": "fastcalc",
              "summary": "Khởi tạo trực tiếp lớp FastCalcContext độc lập và tính tóm tắt hàm số.",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new FastCalcContext(options?: ContextOptions)",
                "parameters": []
              },
              "exampleCode": "import { FastCalcContext, createFunction, computeSummary } from 'fastcalc';\n\nconst isolated = new FastCalcContext({ locale: 'en' });\ncreateFunction('x^3 - 3*x', { id: 'isoCubic', context: isolated });\nconst summary = computeSummary(isolated.get('isoCubic'), { range: [-2, 2] });\nreturn { stored: isolated.list(), range: summary.range, roots: summary.roots };"
            },
            {
              "id": "fastcalc-getglobalsetup",
              "groupId": "fastcalc-config-context",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { getGlobalSetup } from 'fastcalc';\n\nconst cfg = getGlobalSetup();\nreturn { locale: cfg.locale, theme: cfg.theme, tolerance: cfg.tolerance };"
            },
            {
              "id": "fastcalc-requireversion",
              "groupId": "fastcalc-config-context",
              "name": "requireVersion",
              "title": "requireVersion (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastcalc';\n\nrequireVersion('2.0.0');\nreturn { verifiedMin: '2.0.0', activeVersion: VERSION, compatible: true };"
            },
            {
              "id": "fastcalc-version",
              "groupId": "fastcalc-config-context",
              "name": "VERSION",
              "title": "VERSION (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { VERSION } from 'fastcalc';\n\nreturn { package: 'fastcalc', version: VERSION, major: Number(VERSION.split('.')[0]) };"
            },
            {
              "id": "fastcalc-version-date",
              "groupId": "fastcalc-config-context",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { VERSION_DATE } from 'fastcalc';\n\nreturn { releaseDate: VERSION_DATE, year: Number(VERSION_DATE.slice(0, 4)) };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-data",
      "scope": "public",
      "name": "2. Khởi tạo & Biến đổi Dữ liệu",
      "description": "Tạo thực thể, phân phối đặc biệt, biến đổi, lọc và quản lý trạng thái.",
      "groups": [
        {
          "id": "fastcalc-data-create",
          "name": "2a. Khởi tạo Đối tượng & Dữ liệu",
          "description": "Tạo thực thể hình học, hàm số, đồ thị và tập dữ liệu gốc.",
          "items": [
            {
              "id": "fastcalc-createconic",
              "groupId": "fastcalc-data-create",
              "name": "createConic",
              "title": "createConic (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createConic } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createConic } from 'fastcalc';\n\nconst ellipse = createConic({ type: 'ellipse', center: [1, -1], a: 4, b: 2 }, { id: 'ell1' });\nreturn { id: ellipse.id, conicType: ellipse.conicType, atCenter: ellipse.evaluate(1, -1) };"
            },
            {
              "id": "fastcalc-createfunction",
              "groupId": "fastcalc-data-create",
              "name": "createFunction",
              "title": "createFunction (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFunction } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\n\nconst quad = createFunction('2*x^2 - 8*x + 6', { id: 'parabola' });\nreturn { id: quad.id, kind: quad.kind, atThree: quad.evaluate(3) };"
            },
            {
              "id": "fastcalc-createimplicit",
              "groupId": "fastcalc-data-create",
              "name": "createImplicit",
              "title": "createImplicit (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createImplicit } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createImplicit } from 'fastcalc';\n\nconst folium = createImplicit('x^3 + y^3 - 3*x*y', {\n  id: 'folium',\n  bounds: { x: [-3, 3], y: [-3, 3] },\n});\nreturn { id: folium.id, residualAtOrigin: folium.evaluate(0, 0) };"
            },
            {
              "id": "fastcalc-createparametric",
              "groupId": "fastcalc-data-create",
              "name": "createParametric",
              "title": "createParametric (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createParametric } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createParametric } from 'fastcalc';\n\nconst lissajous = createParametric('3*cos(t)', '2*sin(2*t)', {\n  id: 'lissajous',\n  tRange: [0, 2 * Math.PI],\n});\nreturn { id: lissajous.id, start: lissajous.evaluate(0) };"
            },
            {
              "id": "fastcalc-createpiecewise",
              "groupId": "fastcalc-data-create",
              "name": "createPiecewise",
              "title": "createPiecewise (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPiecewise } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise } from 'fastcalc';\n\nconst pw = createPiecewise([\n  { range: [-5, 0], expr: '-x + 1' },\n  { range: [0, 5], expr: 'x^2 + 1' },\n], { id: 'pwRamp' });\nreturn { id: pw.id, atNeg2: pw.evaluate(-2), atTwo: pw.evaluate(2) };"
            },
            {
              "id": "fastcalc-createpolar",
              "groupId": "fastcalc-data-create",
              "name": "createPolar",
              "title": "createPolar (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPolar } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPolar } from 'fastcalc';\n\nconst rose = createPolar('2*cos(3*t)', {\n  id: 'rose3',\n  thetaRange: [0, Math.PI],\n});\nreturn { id: rose.id, rAtZero: rose.evaluateRadius(0), ptAtZero: rose.evaluate(0) };"
            },
            {
              "id": "fastcalc-createpolyline",
              "groupId": "fastcalc-data-create",
              "name": "createPolyline",
              "title": "createPolyline (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPolyline } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPolyline } from 'fastcalc';\n\nconst tri = createPolyline([[0, 0], [4, 0], [2, 3]], { id: 'triWave', closed: true });\nreturn { id: tri.id, vertexCount: tri.points.length, closed: tri.closed };"
            },
            {
              "id": "fastcalc-createspline",
              "groupId": "fastcalc-data-create",
              "name": "createSpline",
              "title": "createSpline (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSpline } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createSpline } from 'fastcalc';\n\nconst sp = createSpline([[0, 0], [1, 2], [3, 1], [4, 3]], { id: 'smoothSp', tension: 0.5 });\nreturn { id: sp.id, midpoint: sp.evaluate(0.5) };"
            },
            {
              "id": "fastcalc-parseexpression",
              "groupId": "fastcalc-data-create",
              "name": "parseExpression",
              "title": "parseExpression (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { parseExpression } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { parseExpression } from 'fastcalc';\n\nconst ast = parseExpression('2*x^2 + 3*x - 7');\nreturn { kind: ast.kind, op: ast.kind === 'binary' ? ast.op : null };"
            }
          ]
        },
        {
          "id": "fastcalc-data-special",
          "name": "2b. Dựng Hình Đặc biệt & Phân phối",
          "description": "Đối tượng dẫn xuất chuyên sâu: điểm đặc biệt tam giác, phép biến hình, phân phối xác suất.",
          "items": [
            {
              "id": "fastcalc-createaccumulation",
              "groupId": "fastcalc-data-special",
              "name": "createAccumulation",
              "title": "createAccumulation (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createAccumulation } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createAccumulation } from 'fastcalc';\n\nconst acc = createAccumulation('x^2', { id: 'accCubic', lowerBound: 0, steps: 100 });\nreturn { id: acc.id, atThree: Number(acc.evaluate(3).toFixed(4)) };"
            },
            {
              "id": "fastcalc-createcomposite",
              "groupId": "fastcalc-data-special",
              "name": "createComposite",
              "title": "createComposite (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createComposite } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createComposite } from 'fastcalc';\n\nconst comp = createComposite('sin(x)', 'x^2 + 1', { id: 'sinQuad' });\nreturn { id: comp.id, atZero: Number(comp.evaluate(0).toFixed(4)) };"
            },
            {
              "id": "fastcalc-createtransform",
              "groupId": "fastcalc-data-special",
              "name": "createTransform",
              "title": "createTransform (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createTransform } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createTransform } from 'fastcalc';\n\nconst absFold = createTransform('x^2 - 4', 'absY', { id: 'absParabola' });\nreturn { id: absFold.id, atZero: absFold.evaluate(0), atTwo: absFold.evaluate(2) };"
            },
            {
              "id": "fastcalc-derivepiecewisebranch",
              "groupId": "fastcalc-data-special",
              "name": "derivePiecewiseBranch",
              "title": "derivePiecewiseBranch (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { derivePiecewiseBranch } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise, derivePiecewiseBranch } from 'fastcalc';\n\nconst pw = createPiecewise([\n  { range: [-3, 1], expr: '2*x + 3' },\n  { range: [1, 5], expr: 'x^2 + 4' },\n], { id: 'pwSrc' });\nconst branch = derivePiecewiseBranch(pw, 1, { id: 'secondBranch' });\nreturn { id: branch.id, atThree: branch.evaluate(3) };"
            }
          ]
        },
        {
          "id": "fastcalc-data-transform",
          "name": "2c. Biến đổi, Lọc & Trạng thái",
          "description": "Biến đổi, lọc, chuẩn hóa dữ liệu, quản lý metadata và trạng thái Context.",
          "items": [
            {
              "id": "fastcalc-deriveparams",
              "groupId": "fastcalc-data-transform",
              "name": "deriveParams",
              "title": "deriveParams (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { deriveParams } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, deriveParams } from 'fastcalc';\n\nconst parametricFn = createFunction('a*x^2 + b*x + c', {\n  id: 'paramQuad',\n  params: { a: 2 },\n});\nconst derived = deriveParams(parametricFn, { b: -5 });\nreturn { names: derived.names, unbound: derived.unbound };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-compute",
      "scope": "public",
      "name": "3. Tính toán, Giải thuật & Kiểm tra",
      "description": "Chỉ số cơ bản, giải thuật lõi, giải tích, suy diễn và vị từ kiểm tra.",
      "groups": [
        {
          "id": "fastcalc-compute-metrics",
          "name": "3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản",
          "description": "Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp và truy xuất thuộc tính.",
          "items": [
            {
              "id": "fastcalc-computearea",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeArea",
              "title": "computeArea (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeArea } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeArea } from 'fastcalc';\n\nconst upper = createFunction('4 - x^2', { id: 'upperCap' });\nconst lower = createFunction('x^2', { id: 'lowerBowl' });\nconst res = computeArea(upper, { range: [-1.4142, 1.4142], second: lower, steps: 200 });\nreturn { area: Number(res.area.toFixed(3)), signed: res.signed };"
            },
            {
              "id": "fastcalc-computedomain",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeDomain",
              "title": "computeDomain (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDomain } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeDomain } from 'fastcalc';\n\nconst invSqrt = createFunction('1 / sqrt(9 - x^2)', { id: 'domInvSqrt' });\nconst dom = computeDomain(invSqrt, { range: [-5, 5], samples: 200 });\nreturn { intervals: dom.intervals, excludedCount: dom.excludedPoints.length };"
            },
            {
              "id": "fastcalc-computelimit",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeLimit",
              "title": "computeLimit (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeLimit } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeLimit } from 'fastcalc';\n\nconst sinc = createFunction('sin(x) / x', { id: 'sincFn' });\nconst lim = computeLimit(sinc, { at: 0, direction: 'both' });\nreturn { exists: lim.exists, value: lim.value };"
            },
            {
              "id": "fastcalc-computelinerelation",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeLineRelation",
              "title": "computeLineRelation (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeLineRelation } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeLineRelation } from 'fastcalc';\n\nconst f = createFunction('x^2', { id: 'relParab' });\nconst res = computeLineRelation(f, { line: { slope: 2, intercept: -1 }, range: [-2, 4] });\nreturn { relation: res.relation, intersections: res.intersections };"
            },
            {
              "id": "fastcalc-computesummary",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeSummary",
              "title": "computeSummary (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSummary } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSummary } from 'fastcalc';\n\nconst fn = createFunction('x^2 - 2*x - 3', { id: 'sumQuad' });\nconst summary = computeSummary(fn, { range: [-2, 4] });\nreturn { roots: summary.roots, yIntercept: summary.yIntercept, min: summary.min };"
            },
            {
              "id": "fastcalc-computesymmetry",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeSymmetry",
              "title": "computeSymmetry (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSymmetry } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSymmetry } from 'fastcalc';\n\nconst oddFn = createFunction('x^3 - 5*x', { id: 'oddCubic' });\nconst sym = computeSymmetry(oddFn, { range: [-4, 4] });\nreturn { symmetry: sym.symmetry, isEven: sym.isEven, isOdd: sym.isOdd };"
            },
            {
              "id": "fastcalc-computevaluetable",
              "groupId": "fastcalc-compute-metrics",
              "name": "computeValueTable",
              "title": "computeValueTable (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeValueTable } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeValueTable } from 'fastcalc';\n\nconst recip = createFunction('1 / (x - 1)', { id: 'recipFn' });\nconst tbl = computeValueTable(recip, { xValues: [-1, 0, 1, 2, 3] });\nreturn { rowCount: tbl.rows.length, atOne: tbl.rows[2].y };"
            }
          ]
        },
        {
          "id": "fastcalc-compute-algorithms",
          "name": "3b. Giải thuật, Giải tích & Suy diễn Nâng cao",
          "description": "Thuật toán đồ thị, tích phân/ODE, giải hình học/tối ưu, hồi quy và xác suất.",
          "items": [
            {
              "id": "fastcalc-compileexpression",
              "groupId": "fastcalc-compute-algorithms",
              "name": "compileExpression",
              "title": "compileExpression (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { compileExpression } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { compileExpression } from 'fastcalc';\n\nconst evalPoly = compileExpression('x^3 - 6*x + 1');\nreturn { atZero: evalPoly({ x: 0 }), atTwo: evalPoly({ x: 2 }) };"
            },
            {
              "id": "fastcalc-computearclength",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeArcLength",
              "title": "computeArcLength (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeArcLength } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeArcLength } from 'fastcalc';\n\nconst lineFn = createFunction('0.75*x + 1', { id: 'arcLine' });\nconst res = computeArcLength(lineFn, { range: [0, 4], steps: 100 });\nreturn { length: Number(res.length.toFixed(4)), expected: 5 };"
            },
            {
              "id": "fastcalc-computeasymptotes",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeAsymptotes",
              "title": "computeAsymptotes (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeAsymptotes } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeAsymptotes } from 'fastcalc';\n\nconst rat = createFunction('(2*x^2 + 1) / (x - 1)', { id: 'ratAsymp' });\nconst res = computeAsymptotes(rat, { range: [-10, 10] });\nreturn { vertical: res.vertical, oblique: res.oblique };"
            },
            {
              "id": "fastcalc-computecentroid",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCentroid",
              "title": "computeCentroid (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCentroid } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeCentroid } from 'fastcalc';\n\nconst semi = createFunction('sqrt(4 - x^2)', { id: 'semiDisk' });\nconst res = computeCentroid(semi, { range: [-2, 2], steps: 200 });\nreturn { cx: Number(res.centroid[0].toFixed(3)), cy: Number(res.centroid[1].toFixed(3)) };"
            },
            {
              "id": "fastcalc-computeconcavity",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeConcavity",
              "title": "computeConcavity (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeConcavity } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeConcavity } from 'fastcalc';\n\nconst cubic = createFunction('x^3 - 3*x^2 + 2', { id: 'concCubic' });\nconst res = computeConcavity(cubic, { range: [-1, 3], samples: 120 });\nreturn { intervals: res.intervals.length, inflectionPoints: res.inflectionPoints };"
            },
            {
              "id": "fastcalc-computeconic",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeConic",
              "title": "computeConic (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeConic } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createConic, computeConic } from 'fastcalc';\n\nconst hyp = createConic({ type: 'hyperbola', center: [0, 0], a: 3, b: 4 }, { id: 'hyp1' });\nconst info = computeConic(hyp);\nreturn { conicType: info.conicType, eccentricity: info.eccentricity, fociCount: info.foci.length };"
            },
            {
              "id": "fastcalc-computecontinuity",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeContinuity",
              "title": "computeContinuity (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeContinuity } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise, computeContinuity } from 'fastcalc';\n\nconst stepFn = createPiecewise([\n  { range: [-3, 1], expr: 'x + 1' },\n  { range: [1, 4], expr: 'x + 3' },\n], { id: 'jumpFn' });\nconst res = computeContinuity(stepFn, { at: 1 });\nreturn { continuous: res.continuous, discontinuityType: res.discontinuityType };"
            },
            {
              "id": "fastcalc-computecurveintersections",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCurveIntersections",
              "title": "computeCurveIntersections (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCurveIntersections } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeCurveIntersections } from 'fastcalc';\n\nconst f1 = createFunction('x^2', { id: 'parab' });\nconst f2 = createFunction('2*x + 3', { id: 'secant' });\nconst pts = computeCurveIntersections(f1, f2, { range: [-2, 4], samples: 200 });\nreturn { count: pts.length, points: pts };"
            },
            {
              "id": "fastcalc-computecurvepath",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeCurvePath",
              "title": "computeCurvePath (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeCurvePath } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeCurvePath } from 'fastcalc';\n\nconst wave = createFunction('cos(2*x)', { id: 'cosWave' });\nconst pts = computeCurvePath(wave, { range: [0, Math.PI], samples: 16 });\nreturn { pointCount: pts.length, first: pts[0], last: pts[pts.length - 1] };"
            },
            {
              "id": "fastcalc-computedifferentiability",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeDifferentiability",
              "title": "computeDifferentiability (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDifferentiability } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeDifferentiability } from 'fastcalc';\n\nconst cusp = createFunction('abs(x - 2)', { id: 'absCorner' });\nconst res = computeDifferentiability(cusp, { at: 2 });\nreturn {\n  differentiable: res.differentiable,\n  leftDerivative: res.leftDerivative,\n  rightDerivative: res.rightDerivative,\n};"
            },
            {
              "id": "fastcalc-computeintegral",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeIntegral",
              "title": "computeIntegral (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeIntegral } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeIntegral } from 'fastcalc';\n\nconst expBell = createFunction('exp(-x^2)', { id: 'gaussIntegrand' });\nconst res = computeIntegral(expBell, { range: [0, 1], steps: 100 });\nreturn { value: Number(res.value.toFixed(4)), steps: res.steps };"
            },
            {
              "id": "fastcalc-computeinverse",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeInverse",
              "title": "computeInverse (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeInverse } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeInverse } from 'fastcalc';\n\nconst mono = createFunction('x^3 + x', { id: 'monoCube' });\nconst inv = computeInverse(mono, { range: [-2, 2], samples: 100 });\nreturn {\n  isMonotonic: inv.isMonotonic,\n  direction: inv.direction,\n  invAtTen: inv.evaluateInverse(10),\n};"
            },
            {
              "id": "fastcalc-computekinematics",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeKinematics",
              "title": "computeKinematics (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeKinematics } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createParametric, computeKinematics } from 'fastcalc';\n\nconst helix2d = createParametric('2*cos(t)', '2*sin(t)', { id: 'orbit', tRange: [0, 2 * Math.PI] });\nconst kin = computeKinematics(helix2d, { at: Math.PI / 4 });\nreturn { speed: Number(kin.speed.toFixed(4)), curvature: Number(kin.curvature.toFixed(4)) };"
            },
            {
              "id": "fastcalc-computenormal",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeNormal",
              "title": "computeNormal (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeNormal } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeNormal } from 'fastcalc';\n\nconst curve = createFunction('x^2', { id: 'normParab' });\nconst norm = computeNormal(curve, { at: 1 });\nreturn { slope: Number(norm.slope.toFixed(3)), equation: norm.equation };"
            },
            {
              "id": "fastcalc-computeoptimum",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeOptimum",
              "title": "computeOptimum (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeOptimum } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeOptimum } from 'fastcalc';\n\nconst quartic = createFunction('x^4 - 4*x^2 + 1', { id: 'doubleWell' });\nconst opt = computeOptimum(quartic, { range: [-2.5, 2.5], samples: 200 });\nreturn { min: opt.min, max: opt.max, localMinCount: opt.localMinima.length };"
            },
            {
              "id": "fastcalc-computeparamcondition",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeParamCondition",
              "title": "computeParamCondition (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeParamCondition } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { computeParamCondition } from 'fastcalc';\n\nconst res = computeParamCondition('x^2 - m*x + 1', {\n  paramName: 'm',\n  paramRange: [-4, 4],\n  xRange: [-5, 5],\n  paramSteps: 16,\n  predicate: (rootsCount) => rootsCount === 2,\n});\nreturn { paramName: res.paramName, matchingCount: res.matchingValues.length, totalTested: res.totalTested };"
            },
            {
              "id": "fastcalc-computeparametricanalysis",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeParametricAnalysis",
              "title": "computeParametricAnalysis (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeParametricAnalysis } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createParametric, computeParametricAnalysis } from 'fastcalc';\n\nconst cycloid = createParametric('t - sin(t)', '1 - cos(t)', {\n  id: 'cycloid',\n  tRange: [0, 2 * Math.PI],\n});\nconst info = computeParametricAnalysis(cycloid, { steps: 120 });\nreturn { arcLength: Number(info.arcLength.toFixed(3)), endPoint: info.endPoint };"
            },
            {
              "id": "fastcalc-computesolid",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSolid",
              "title": "computeSolid (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSolid } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSolid } from 'fastcalc';\n\nconst coneLine = createFunction('0.5*x', { id: 'coneGen' });\nconst solid = computeSolid(coneLine, { range: [0, 4], axis: 'x', steps: 100 });\nreturn { volume: Number(solid.volume.toFixed(3)), axis: solid.axis };"
            },
            {
              "id": "fastcalc-computesolutionsat",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSolutionsAt",
              "title": "computeSolutionsAt (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSolutionsAt } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSolutionsAt } from 'fastcalc';\n\nconst trig = createFunction('sin(x)', { id: 'trigWave' });\nconst roots = computeSolutionsAt(trig, { range: [0, 7], y: 0.5, samples: 200 });\nreturn { solutionCount: roots.length, firstRoot: roots[0] };"
            },
            {
              "id": "fastcalc-computespecialpoints",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSpecialPoints",
              "title": "computeSpecialPoints (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSpecialPoints } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSpecialPoints } from 'fastcalc';\n\nconst poly = createFunction('x^3 - 3*x', { id: 'specCubic' });\nconst pts = computeSpecialPoints(poly, { range: [-2.5, 2.5] });\nreturn {\n  xIntercepts: pts.xIntercepts.length,\n  yIntercept: pts.yIntercept,\n  extrema: pts.extrema.length,\n};"
            },
            {
              "id": "fastcalc-computesurfacearea",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeSurfaceArea",
              "title": "computeSurfaceArea (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSurfaceArea } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSurfaceArea } from 'fastcalc';\n\nconst frustum = createFunction('x + 1', { id: 'frustumLine' });\nconst res = computeSurfaceArea(frustum, { range: [0, 2], steps: 100 });\nreturn { surfaceArea: Number(res.surfaceArea.toFixed(3)), range: res.range };"
            },
            {
              "id": "fastcalc-computetangents",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeTangents",
              "title": "computeTangents (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeTangents } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeTangents } from 'fastcalc';\n\nconst expFn = createFunction('exp(x)', { id: 'expCurve' });\nconst tan = computeTangents(expFn, { at: 0 });\nreturn { slope: Number(tan.slope.toFixed(3)), equation: tan.equation };"
            },
            {
              "id": "fastcalc-computetaylor",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeTaylor",
              "title": "computeTaylor (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeTaylor } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeTaylor } from 'fastcalc';\n\nconst cosFn = createFunction('cos(x)', { id: 'cosTaylor' });\nconst taylor = computeTaylor(cosFn, { at: 0, degree: 4 });\nreturn { degree: taylor.degree, coeffs: taylor.coefficients.map((c) => Number(c.toFixed(3))) };"
            },
            {
              "id": "fastcalc-computevariationtable",
              "groupId": "fastcalc-compute-algorithms",
              "name": "computeVariationTable",
              "title": "computeVariationTable (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeVariationTable } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeVariationTable } from 'fastcalc';\n\nconst cubic = createFunction('x^3 - 3*x + 2', { id: 'varCubic' });\nconst vt = computeVariationTable(cubic, { range: [-2, 2], samples: 120 });\nreturn { pointCount: vt.points.length, intervalCount: vt.intervals.length };"
            },
            {
              "id": "fastcalc-evaluateast",
              "groupId": "fastcalc-compute-algorithms",
              "name": "evaluateAst",
              "title": "evaluateAst (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { evaluateAst } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { parseExpression, evaluateAst } from 'fastcalc';\n\nconst ast = parseExpression('a*x^2 + b*x + c');\nconst value = evaluateAst(ast, { a: 2, b: -3, c: 4, x: 5 });\nreturn { value, expected: 39 };"
            },
            {
              "id": "fastcalc-extractvariables",
              "groupId": "fastcalc-compute-algorithms",
              "name": "extractVariables",
              "title": "extractVariables (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { extractVariables } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { parseExpression, extractVariables } from 'fastcalc';\n\nconst ast = parseExpression('m*x + n*sin(t)');\nconst vars = extractVariables(ast);\nreturn { variables: [...vars] };"
            },
            {
              "id": "fastcalc-max-ast-depth",
              "groupId": "fastcalc-compute-algorithms",
              "name": "MAX_AST_DEPTH",
              "title": "MAX_AST_DEPTH (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MAX_AST_DEPTH } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { MAX_AST_DEPTH, parseExpression } from 'fastcalc';\n\nconst ast = parseExpression('sin(x^2 + 1)');\nreturn { maxDepth: MAX_AST_DEPTH, rootKind: ast.kind };"
            },
            {
              "id": "fastcalc-max-expression-length",
              "groupId": "fastcalc-compute-algorithms",
              "name": "MAX_EXPRESSION_LENGTH",
              "title": "MAX_EXPRESSION_LENGTH (fastcalc)",
              "kind": "const",
              "subpath": "fastcalc",
              "summary": "Biểu tượng const thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MAX_EXPRESSION_LENGTH } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { MAX_EXPRESSION_LENGTH, parseExpression } from 'fastcalc';\n\nconst expr = 'x^3 - 2*x + 5';\nconst ast = parseExpression(expr);\nreturn { maxLen: MAX_EXPRESSION_LENGTH, exprLen: expr.length, parsedKind: ast.kind };"
            },
            {
              "id": "fastcalc-solveode",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveOde",
              "title": "solveOde (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveOde } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { solveOde } from 'fastcalc';\n\nconst sol = solveOde((x, y) => x - y, { x0: 0, y0: 1, xEnd: 2, steps: 40, method: 'rk4' });\nreturn { method: sol.method, finalPoint: sol.finalPoint };"
            },
            {
              "id": "fastcalc-solveoderk4",
              "groupId": "fastcalc-compute-algorithms",
              "name": "solveOdeRk4",
              "title": "solveOdeRk4 (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveOdeRk4 } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { solveOdeRk4 } from 'fastcalc';\n\nconst sol = solveOdeRk4('-2*x*y', { x0: 0, y0: 1, xEnd: 1, steps: 50 });\nreturn { steps: sol.steps, finalY: Number(sol.finalPoint[1].toFixed(4)) };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-themes",
      "scope": "public",
      "name": "4. Giao diện, Theme & Màu sắc",
      "description": "Bộ theme chuẩn, tùy biến theo scope và kiểm tra tương phản WCAG trước khi render.",
      "groups": [
        {
          "id": "fastcalc-themes-presets",
          "name": "4a. Bộ Theme chuẩn & Tra cứu",
          "description": "Danh sách theme tích hợp, tra cứu thông số mặc định, registry và hợp đồng Theme.",
          "items": [
            {
              "id": "fastcalc-gettheme",
              "groupId": "fastcalc-themes-presets",
              "name": "getTheme",
              "title": "getTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-presets, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { getTheme } from 'fastcalc/themes';\n\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, primary: theme.slots.primary, mode: theme.meta.mode };"
            },
            {
              "id": "fastcalc-theme-ids",
              "groupId": "fastcalc-themes-presets",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastcalc/themes)",
              "kind": "const",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEME_IDS } from 'fastcalc/themes';\n\nreturn { count: THEME_IDS.length, sample: THEME_IDS.slice(0, 4) };"
            },
            {
              "id": "fastcalc-themeid",
              "groupId": "fastcalc-themes-presets",
              "name": "ThemeId",
              "title": "ThemeId (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeId } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeId, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-themes",
              "groupId": "fastcalc-themes-presets",
              "name": "THEMES",
              "title": "THEMES (fastcalc/themes)",
              "kind": "const",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEMES } from 'fastcalc/themes';\n\nreturn {\n  sgkMode: THEMES['sgk-vietnam'].meta.mode,\n  darkMode: THEMES['cinema-dark'].meta.mode,\n};"
            },
            {
              "id": "fastcalc-themespec",
              "groupId": "fastcalc-themes-presets",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSpec } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastcalc/types' };"
            }
          ]
        },
        {
          "id": "fastcalc-themes-scope",
          "name": "4b. Tùy biến, Phạm vi & Trạng thái Theme",
          "description": "Định nghĩa theme mở rộng, resolve override, đổi theme cục bộ (withTheme) và toàn cục.",
          "items": [
            {
              "id": "fastcalc-definetheme",
              "groupId": "fastcalc-themes-scope",
              "name": "defineTheme",
              "title": "defineTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { defineTheme, getTheme } from 'fastcalc/themes';\n\nconst base = getTheme('nordic-textbook');\nconst custom = defineTheme('atlas-custom', {\n  ...base,\n  id: 'atlas-custom',\n  meta: { ...base.meta, name: 'Atlas Custom' },\n  slots: { ...base.slots, primary: '#0f766e' },\n});\nreturn { id: custom.id, primary: custom.slots.primary };"
            },
            {
              "id": "fastcalc-resolvetheme",
              "groupId": "fastcalc-themes-scope",
              "name": "resolveTheme",
              "title": "resolveTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveTheme } from 'fastcalc/themes';\n\nconst resolved = resolveTheme('ams-classic', { slots: { accent: '#b91c1c' } });\nreturn { id: resolved.id, accent: resolved.slots.accent };"
            },
            {
              "id": "fastcalc-withtheme",
              "groupId": "fastcalc-themes-scope",
              "name": "withTheme",
              "title": "withTheme (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { withTheme } from 'fastcalc/themes';\n\nconst out = withTheme('cinema-dark', (active) => ({\n  id: active.id,\n  canvas: active.slots.canvas,\n}));\nreturn out;"
            }
          ]
        },
        {
          "id": "fastcalc-themes-color-wcag",
          "name": "4c. Màu sắc, Tương phản WCAG & Xuất CSS",
          "description": "Phân tích màu, tính độ sáng/tương phản WCAG và xuất biến CSS (--fg-*).",
          "items": [
            {
              "id": "fastcalc-contrastratio",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "contrastRatio",
              "title": "contrastRatio (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { contrastRatio } from 'fastcalc/themes';\n\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio: Number(ratio.toFixed(2)), aaPass: ratio >= 4.5 };"
            },
            {
              "id": "fastcalc-relativeluminance",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { relativeLuminance } from 'fastcalc/themes';\n\nreturn {\n  white: relativeLuminance('#ffffff'),\n  black: relativeLuminance('#000000'),\n};"
            },
            {
              "id": "fastcalc-resolvecontrastsafecolor",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'fastcalc/themes';\n\nconst safe = resolveContrastSafeColor('#e2e8f0', '#0f172a', '#ffffff', 4.5);\nreturn { chosenColor: safe };"
            },
            {
              "id": "fastcalc-tothemecssvars",
              "groupId": "fastcalc-themes-color-wcag",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastcalc/themes)",
              "kind": "function",
              "subpath": "fastcalc/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"fastcalc/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/themes) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastcalc/themes';",
                "parameters": []
              },
              "exampleCode": "import { toThemeCssVars } from 'fastcalc/themes';\n\nconst vars = toThemeCssVars('sgk-vietnam');\nreturn { keys: Object.keys(vars).slice(0, 4), primary: vars['--fc-primary'] };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-graphics-io",
      "scope": "public",
      "name": "5. Đồ họa, Bảng biểu & Tuần tự hóa",
      "description": "Dựng SceneIR/Viewport, render SVG & Canvas, bảng biểu/đề thi và xuất JSON/CSV.",
      "groups": [
        {
          "id": "fastcalc-graphics-scene",
          "name": "5a. SceneIR, Layer & Khung nhìn (Viewport)",
          "description": "Dựng cấu trúc đồ họa trung gian, layer, hệ trục, viewport và tọa độ.",
          "items": [
            {
              "id": "fastcalc-axeslayer",
              "groupId": "fastcalc-graphics-scene",
              "name": "axesLayer",
              "title": "axesLayer (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, axesLayer } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-5, 5], y: [-5, 5] }, { width: 400, height: 300 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nreturn { id: layer.id, primitiveCount: layer.primitives.length };"
            },
            {
              "id": "fastcalc-buildscene",
              "groupId": "fastcalc-graphics-scene",
              "name": "buildScene",
              "title": "buildScene (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildScene } from 'fastcalc/ir';\n\nconst f = createFunction('x^2 - 2', { id: 'sceneParabola' });\nconst scene = buildScene([f], { title: 'Parabola', width: 480, height: 320 });\nreturn { kind: scene.kind, layerCount: scene.layers.length, theme: scene.theme };"
            },
            {
              "id": "fastcalc-createscenebuilder",
              "groupId": "fastcalc-graphics-scene",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ title: 'Builder Demo', width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 4] })\n  .addPolyline({ id: 'curve', points: [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]], stroke: '#2563eb' })\n  .addLegend([{ label: 'y = x^2', color: '#2563eb' }])\n  .build();\nreturn { kind: scene.kind, layers: scene.layers.map((l) => l.id) };"
            },
            {
              "id": "fastcalc-fitviewport",
              "groupId": "fastcalc-graphics-scene",
              "name": "fitViewport",
              "title": "fitViewport (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-4, 4], y: [-2, 6] }, { width: 480, height: 320, padding: 32 });\nreturn { width: vp.width, height: vp.height, xStep: vp.xTicks.step };"
            },
            {
              "id": "fastcalc-getscenelatexlabels",
              "groupId": "fastcalc-graphics-scene",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [-2, 2], y: [-1, 3] })\n  .addText({ id: 'lbl', at: [0, 1], text: 'f(0)=1', latex: 'f(0) = 1' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { count: labels.length, firstLatex: labels[0]?.latex ?? null };"
            },
            {
              "id": "fastcalc-hittestscene",
              "groupId": "fastcalc-graphics-scene",
              "name": "hitTestScene",
              "title": "hitTestScene (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, toViewportPoint } from 'fastcalc/ir';\n\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [0, 4], y: [0, 4] })\n  .addCircle({ id: 'peakPt', center: [2, 2], radiusPx: 6, fill: '#dc2626' })\n  .build();\nconst targetPx = toViewportPoint(scene.viewport, [2, 2]);\nconst hit = hitTestScene(scene, targetPx, 10);\nreturn { hit: hit.hit, targetId: hit.targetId };"
            },
            {
              "id": "fastcalc-legendlayer",
              "groupId": "fastcalc-graphics-scene",
              "name": "legendLayer",
              "title": "legendLayer (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [-3, 3], y: [-2, 2] }, { width: 420, height: 280 });\nconst layer = legendLayer([\n  { label: 'f(x) = sin(x)', color: '#1d4ed8' },\n  { label: 'g(x) = cos(x)', color: '#dc2626', dash: [4, 4] },\n], vp);\nreturn { id: layer.id, primitiveCount: layer.primitives.length };"
            },
            {
              "id": "fastcalc-niceticks",
              "groupId": "fastcalc-graphics-scene",
              "name": "niceTicks",
              "title": "niceTicks (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { niceTicks } from 'fastcalc/ir';\n\nconst ticks = niceTicks([-3.7, 8.2], 6);\nreturn { step: ticks.step, values: ticks.values };"
            },
            {
              "id": "fastcalc-toviewportpoint",
              "groupId": "fastcalc-graphics-scene",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastcalc/ir)",
              "kind": "function",
              "subpath": "fastcalc/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"fastcalc/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/ir) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastcalc/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastcalc/ir';\n\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 400, height: 400, padding: 20 });\nconst px = toViewportPoint(vp, [5, 5]);\nreturn { pixelX: px[0], pixelY: px[1] };"
            }
          ]
        },
        {
          "id": "fastcalc-graphics-render",
          "name": "5b. Render Đồ họa SVG & Canvas",
          "description": "Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas (drivers, draw*, renderSvg*, renderCanvas).",
          "items": [
            {
              "id": "fastcalc-canvasdriver",
              "groupId": "fastcalc-graphics-render",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastcalc/canvas)",
              "kind": "class",
              "subpath": "fastcalc/canvas",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"fastcalc/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/canvas) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastcalc/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { CanvasDriver } from 'fastcalc/canvas';\n\nconst ops = [];\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() {}, beginPath() { ops.push('begin'); },\n  closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {}, fill() {},\n  stroke() { ops.push('stroke'); }, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst f = createFunction('cos(x)', { id: 'canvasCos' });\nconst summary = new CanvasDriver().render(f, mockCtx);\nreturn { width: summary.width, drawCalls: summary.drawCalls, strokes: ops.length };"
            },
            {
              "id": "fastcalc-rendercanvas",
              "groupId": "fastcalc-graphics-render",
              "name": "renderCanvas",
              "title": "renderCanvas (fastcalc/canvas)",
              "kind": "function",
              "subpath": "fastcalc/canvas",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"fastcalc/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/canvas) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastcalc/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { renderCanvas } from 'fastcalc/canvas';\n\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',\n  save() {}, restore() {}, setTransform() {}, clearRect() {}, beginPath() {}, closePath() {},\n  moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {}, fill() {}, stroke() {},\n  fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst f = createFunction('x^2 - 1', { id: 'canvasQuad' });\nconst summary = renderCanvas(f, mockCtx, { dpr: 2 });\nreturn { width: summary.width, height: summary.height, drawCalls: summary.drawCalls };"
            },
            {
              "id": "fastcalc-rendersvg",
              "groupId": "fastcalc-graphics-render",
              "name": "renderSvg",
              "title": "Vẽ đồ thị hàm số ra chuỗi SVG",
              "kind": "function",
              "subpath": "fastcalc/svg",
              "summary": "Dựng SceneIR từ buildScene / curveLayer và xuất SVG qua renderSvg.",
              "definition": "Thuộc hợp đồng công khai (fastcalc/svg) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "renderSvg(sceneOrTarget: SceneIR | BuildSceneInput, options?: SvgRenderOptions): string",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { renderSvg } from 'fastcalc/svg';\n\nconst f = createFunction('x^3 - x', { id: 'svgCubic' });\nconst svg = renderSvg(f, { theme: 'swiss-editorial', includeBackground: true });\nreturn { isSvg: svg.startsWith('<svg'), length: svg.length };"
            },
            {
              "id": "fastcalc-svgdriver",
              "groupId": "fastcalc-graphics-render",
              "name": "SvgDriver",
              "title": "SvgDriver (fastcalc/svg)",
              "kind": "class",
              "subpath": "fastcalc/svg",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"fastcalc/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/svg) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastcalc/svg';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { SvgDriver } from 'fastcalc/svg';\n\nconst f = createFunction('sin(x)', { id: 'svgSin' });\nconst driver = new SvgDriver({ theme: 'ams-classic' });\nconst svg = driver.renderToString(f, { ariaLabel: 'Sine wave' });\nreturn { isSvg: svg.startsWith('<svg'), length: svg.length };"
            }
          ]
        },
        {
          "id": "fastcalc-graphics-tables-exports",
          "name": "5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu",
          "description": "Bảng biến thiên, bảng ma trận/độ bậc, sinh đề thi, serialize/deserialize JSON và xuất tọa độ/CSV.",
          "items": [
            {
              "id": "fastcalc-buildpiecewisetable",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "buildPiecewiseTable",
              "title": "buildPiecewiseTable (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPiecewiseTable } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createPiecewise } from 'fastcalc';\nimport { buildPiecewiseTable } from 'fastcalc/serialization';\n\nconst pw = createPiecewise([\n  { range: [-4, 0], expr: '-x' },\n  { range: [0, 4], expr: 'x^2' },\n], { id: 'pwTbl' });\nconst table = buildPiecewiseTable(pw);\nreturn { kind: table.kind, headers: table.headers, rowCount: table.rows.length };"
            },
            {
              "id": "fastcalc-buildsigntable",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "buildSignTable",
              "title": "buildSignTable (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildSignTable } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createFunction } from 'fastcalc';\nimport { buildSignTable } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^2 - 1', { id: 'signQuad' });\nconst table = buildSignTable(fn, [-3, 3]);\nreturn { kind: table.kind, headers: table.headers, rowCount: table.rows.length };"
            },
            {
              "id": "fastcalc-buildvariationmodel",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "buildVariationModel",
              "title": "buildVariationModel (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildVariationModel } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeVariationTable } from 'fastcalc';\nimport { buildVariationModel } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^3 - 3*x', { id: 'varModFn' });\nconst vt = computeVariationTable(fn, { range: [-2, 2] });\nconst model = buildVariationModel(vt);\nreturn { kind: model.kind, trends: model.trends };"
            },
            {
              "id": "fastcalc-decodejson",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "decodeJson",
              "title": "decodeJson (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { encodeJson, decodeJson } from 'fastcalc/serialization';\n\nconst encoded = encodeJson({ label: 'exact', count: String(123n), limit: Infinity });\nconst decoded = decodeJson(encoded);\nreturn { label: decoded.label, count: String(decoded.count), isInfinite: decoded.limit === Infinity };"
            },
            {
              "id": "fastcalc-encodejson",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "encodeJson",
              "title": "encodeJson (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createFunction, computeSummary } from 'fastcalc';\nimport { encodeJson } from 'fastcalc/serialization';\n\nconst fn = createFunction('x^2 - 9', { id: 'encQuad' });\nconst json = encodeJson(computeSummary(fn, { range: [-4, 4] }));\nreturn { byteLength: json.length, hasSchema: json.includes('schemaVersion') };"
            },
            {
              "id": "fastcalc-exportdelimited",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "exportDelimited",
              "title": "exportDelimited (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportDelimited } from 'fastcalc/serialization';\n\nconst csv = exportDelimited([\n  { x: -1, y: 1 },\n  { x: 0, y: 0 },\n  { x: 2, y: 4 },\n], { delimiter: ',', includeHeader: true });\nreturn { lines: csv.split('\\n').length, preview: csv.split('\\n')[0] };"
            },
            {
              "id": "fastcalc-exporttable",
              "groupId": "fastcalc-graphics-tables-exports",
              "name": "exportTable",
              "title": "exportTable (fastcalc/serialization)",
              "kind": "function",
              "subpath": "fastcalc/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"fastcalc/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/serialization) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'fastcalc/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportTable } from 'fastcalc/serialization';\n\nconst tbl = exportTable([\n  { x: 0, fx: 1 },\n  { x: 1, fx: 2.718 },\n], { columns: ['x', 'fx'], headers: ['x', 'exp(x)'] });\nreturn { kind: tbl.kind, headers: tbl.headers, rows: tbl.rows.length };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-errors",
      "scope": "public",
      "name": "6. Lỗi, Kiểm định & Chẩn đoán",
      "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
      "groups": [
        {
          "id": "fastcalc-errors-serialization",
          "name": "6. Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
          "items": [
            {
              "id": "fastcalc-errorcode",
              "groupId": "fastcalc-errors-serialization",
              "name": "ErrorCode",
              "title": "ErrorCode (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorCode } from 'fastcalc/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-errordetails",
              "groupId": "fastcalc-errors-serialization",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorDetails } from 'fastcalc/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-fastcalc-error-codes",
              "groupId": "fastcalc-errors-serialization",
              "name": "FASTCALC_ERROR_CODES",
              "title": "FASTCALC_ERROR_CODES (fastcalc/errors)",
              "kind": "const",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng const thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTCALC_ERROR_CODES } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { FASTCALC_ERROR_CODES } from 'fastcalc/errors';\n\nconst codes = Object.keys(FASTCALC_ERROR_CODES);\nreturn { total: codes.length, sample: codes.slice(0, 4) };"
            },
            {
              "id": "fastcalc-fastcalcerror",
              "groupId": "fastcalc-errors-serialization",
              "name": "FastCalcError",
              "title": "FastCalcError (fastcalc/errors)",
              "kind": "class",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastCalcError } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastCalcError, FASTCALC_ERROR_CODES } from 'fastcalc/errors';\n\nconst err = new FastCalcError(FASTCALC_ERROR_CODES.INVALID_INPUT, 'computeLimit', 'Non-finite target point');\nreturn { name: err.name, code: err.code, operation: err.operation };"
            },
            {
              "id": "fastcalc-formatnumber",
              "groupId": "fastcalc-errors-serialization",
              "name": "formatNumber",
              "title": "formatNumber (fastcalc)",
              "kind": "function",
              "subpath": "fastcalc",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastcalc\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatNumber } from 'fastcalc';",
                "parameters": []
              },
              "exampleCode": "import { formatNumber } from 'fastcalc';\n\nreturn {\n  cleanZero: formatNumber(-0),\n  rounded: formatNumber(Math.PI, { decimals: 3, trimTrailingZeros: true }),\n};"
            },
            {
              "id": "fastcalc-isfastcalcerror",
              "groupId": "fastcalc-errors-serialization",
              "name": "isFastCalcError",
              "title": "isFastCalcError (fastcalc/errors)",
              "kind": "function",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastCalcError } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastCalcError, FASTCALC_ERROR_CODES, isFastCalcError } from 'fastcalc/errors';\n\nconst err = new FastCalcError(FASTCALC_ERROR_CODES.NOT_FOUND, 'context.get', 'Missing entity');\nreturn { isFcError: isFastCalcError(err), plainError: isFastCalcError(new Error('x')) };"
            },
            {
              "id": "fastcalc-isfastcalcerrorcode",
              "groupId": "fastcalc-errors-serialization",
              "name": "isFastCalcErrorCode",
              "title": "isFastCalcErrorCode (fastcalc/errors)",
              "kind": "function",
              "subpath": "fastcalc/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"fastcalc/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/errors) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastCalcErrorCode } from 'fastcalc/errors';",
                "parameters": []
              },
              "exampleCode": "import { isFastCalcErrorCode } from 'fastcalc/errors';\n\nreturn {\n  valid: isFastCalcErrorCode('PARSE_ERROR'),\n  invalid: isFastCalcErrorCode('UNKNOWN_CODE'),\n};"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-pillar-types",
      "scope": "public",
      "name": "7. Hợp đồng TypeScript",
      "description": "Kiểu Options đầu vào, Models/Results đầu ra và hợp đồng SceneIR/Theme.",
      "groups": [
        {
          "id": "fastcalc-types-options",
          "name": "7a. Tham số đầu vào, Tùy chọn & Cấu hình",
          "description": "Các kiểu Options, Input, Config, Spec, Params, Policy và Rule truyền vào hàm.",
          "items": [
            {
              "id": "fastcalc-abortsignallike",
              "groupId": "fastcalc-types-options",
              "name": "AbortSignalLike",
              "title": "AbortSignalLike (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AbortSignalLike } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { AbortSignalLike } from 'fastcalc/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvasrenderoptions",
              "groupId": "fastcalc-types-options",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastcalc/types';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-contextoptions",
              "groupId": "fastcalc-types-options",
              "name": "ContextOptions",
              "title": "ContextOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-contextsettings",
              "groupId": "fastcalc-types-options",
              "name": "ContextSettings",
              "title": "ContextSettings (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextSettings } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextSettings } from 'fastcalc/types';\n\nreturn { exported: typeof ContextSettings, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-delimitedoptions",
              "groupId": "fastcalc-types-options",
              "name": "DelimitedOptions",
              "title": "DelimitedOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DelimitedOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { DelimitedOptions } from 'fastcalc/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-globalsetupoptions",
              "groupId": "fastcalc-types-options",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastcalc/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sceneoptions",
              "groupId": "fastcalc-types-options",
              "name": "SceneOptions",
              "title": "SceneOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SceneOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-svgrenderoptions",
              "groupId": "fastcalc-types-options",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastcalc/types';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tableoptions",
              "groupId": "fastcalc-types-options",
              "name": "TableOptions",
              "title": "TableOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TableOptions } from 'fastcalc/types';\n\nreturn { exported: typeof TableOptions, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-viewportoptions",
              "groupId": "fastcalc-types-options",
              "name": "ViewportOptions",
              "title": "ViewportOptions (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportOptions } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ViewportOptions } from 'fastcalc/types';\n\nreturn { exported: typeof ViewportOptions, from: 'fastcalc/types' };"
            }
          ]
        },
        {
          "id": "fastcalc-types-models-results",
          "name": "7b. Mô hình Lõi, Kết quả & Payload",
          "description": "Thực thể dữ liệu/toán học lõi, kiểu Result, Payload, Summary, Report và Cache.",
          "items": [
            {
              "id": "fastcalc-baseentity",
              "groupId": "fastcalc-types-models-results",
              "name": "BaseEntity",
              "title": "BaseEntity (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { BaseEntity } from 'fastcalc/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-bigrat",
              "groupId": "fastcalc-types-models-results",
              "name": "BigRat",
              "title": "BigRat (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { BigRat } from 'fastcalc/types';\n\nreturn { exported: typeof BigRat, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-bounds",
              "groupId": "fastcalc-types-models-results",
              "name": "Bounds",
              "title": "Bounds (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Bounds } from 'fastcalc/types';\n\nreturn { exported: typeof Bounds, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-circleprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CirclePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-contextstore",
              "groupId": "fastcalc-types-models-results",
              "name": "ContextStore",
              "title": "ContextStore (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextStore } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextStore } from 'fastcalc/types';\n\nreturn { exported: typeof ContextStore, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-coreentitykind",
              "groupId": "fastcalc-types-models-results",
              "name": "CoreEntityKind",
              "title": "CoreEntityKind (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CoreEntityKind } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CoreEntityKind } from 'fastcalc/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-hittestresult",
              "groupId": "fastcalc-types-models-results",
              "name": "HitTestResult",
              "title": "HitTestResult (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { HitTestResult } from 'fastcalc/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-identifier",
              "groupId": "fastcalc-types-models-results",
              "name": "Identifier",
              "title": "Identifier (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Identifier } from 'fastcalc/types';\n\nreturn { exported: typeof Identifier, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-legenditem",
              "groupId": "fastcalc-types-models-results",
              "name": "LegendItem",
              "title": "LegendItem (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LegendItem } from 'fastcalc/types';\n\nreturn { exported: typeof LegendItem, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-lineprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LinePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-mathvalue",
              "groupId": "fastcalc-types-models-results",
              "name": "MathValue",
              "title": "MathValue (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { MathValue } from 'fastcalc/types';\n\nreturn { exported: typeof MathValue, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-payload",
              "groupId": "fastcalc-types-models-results",
              "name": "Payload",
              "title": "Payload (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Payload } from 'fastcalc/types';\n\nreturn { exported: typeof Payload, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-point2d",
              "groupId": "fastcalc-types-models-results",
              "name": "Point2D",
              "title": "Point2D (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Point2D } from 'fastcalc/types';\n\nreturn { exported: typeof Point2D, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-polylineprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-rectprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { RectPrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-table",
              "groupId": "fastcalc-types-models-results",
              "name": "Table",
              "title": "Table (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Table } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Table } from 'fastcalc/types';\n\nreturn { exported: typeof Table, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-textprimitive",
              "groupId": "fastcalc-types-models-results",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TextPrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-tickset",
              "groupId": "fastcalc-types-models-results",
              "name": "TickSet",
              "title": "TickSet (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TickSet } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { TickSet } from 'fastcalc/types';\n\nreturn { exported: typeof TickSet, from: 'fastcalc/types' };"
            }
          ]
        },
        {
          "id": "fastcalc-types-graphics-theme",
          "name": "7c. Hợp đồng Đồ họa, SceneIR & Theme",
          "description": "Kiểu node SceneIR, driver/handle SVG & Canvas, tọa độ khung nhìn và cấu trúc Theme.",
          "items": [
            {
              "id": "fastcalc-canvas2dcontextlike",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastcalc/types';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvaslike",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "CanvasLike",
              "title": "CanvasLike (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasLike } from 'fastcalc/types';\n\nreturn { exported: typeof CanvasLike, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-canvasrendersummary",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastcalc/types';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-latexlabel",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "LatexLabel",
              "title": "LatexLabel (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { LatexLabel } from 'fastcalc/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-layer",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Layer",
              "title": "Layer (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Layer } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Layer } from 'fastcalc/types';\n\nreturn { exported: typeof Layer, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sceneir",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "SceneIR",
              "title": "SceneIR (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneIR } from 'fastcalc/types';\n\nreturn { exported: typeof SceneIR, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-sceneprimitive",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ScenePrimitive } from 'fastcalc/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-stroke",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Stroke",
              "title": "Stroke (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Stroke } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Stroke } from 'fastcalc/types';\n\nreturn { exported: typeof Stroke, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-thememeta",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeMeta } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-themeslot",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ThemeSlot",
              "title": "ThemeSlot (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlot } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlot } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeSlot, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-themeslots",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlots } from 'fastcalc/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastcalc/types' };"
            },
            {
              "id": "fastcalc-viewport",
              "groupId": "fastcalc-types-graphics-theme",
              "name": "Viewport",
              "title": "Viewport (fastcalc/types)",
              "kind": "type",
              "subpath": "fastcalc/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"fastcalc/types\".",
              "definition": "Thuộc hợp đồng công khai (fastcalc/types) của fastcalc v2.0.0.",
              "modules": [
                {
                  "name": "fastcalc/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastcalc/types';",
                "parameters": []
              },
              "exampleCode": "import { Viewport } from 'fastcalc/types';\n\nreturn { exported: typeof Viewport, from: 'fastcalc/types' };"
            }
          ]
        }
      ]
    },
    {
      "id": "fastcalc-internal",
      "scope": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastcalc-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastcalc-internal-math-index-ts",
              "groupId": "fastcalc-internal-modules",
              "name": "internal/math/index.ts",
              "title": "Module nội bộ math/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
              "modules": [
                {
                  "name": "src/internal/math/index.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/index.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/index.ts"
            },
            {
              "id": "fastcalc-internal-parser-index-ts",
              "groupId": "fastcalc-internal-modules",
              "name": "internal/parser/index.ts",
              "title": "Module nội bộ parser/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/parser/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
              "modules": [
                {
                  "name": "src/internal/parser/index.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/parser/index.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/parser/index.ts"
            },
            {
              "id": "fastcalc-internal-utils-freeze-ts",
              "groupId": "fastcalc-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
              "modules": [
                {
                  "name": "src/internal/utils/freeze.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/utils/freeze.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/utils/freeze.ts"
            },
            {
              "id": "fastcalc-internal-validation-index-ts",
              "groupId": "fastcalc-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastcalc.",
              "modules": [
                {
                  "name": "src/internal/validation/index.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/validation/index.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/validation/index.ts"
            }
          ]
        }
      ]
    }
  ]
};
