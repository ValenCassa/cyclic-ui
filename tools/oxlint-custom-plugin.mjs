// Custom Oxlint JS Plugin
// Contains custom lint rules ported from ESLint config

/**
 * Rule: enforce-app-file-naming
 * Files under src/app (excluding _shared and api folders) must include .layout. or .page. in their filename
 */
const enforceAppFileNaming = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Files under src/app (excluding _shared folders) must include .layout. or .page. in their filename",
    },
    messages: {
      invalidFilename:
        "Files under src/app (excluding _shared folders) must include .layout. or .page. in their filename. Current filename: {{filename}}",
    },
  },
  create(context) {
    return {
      Program(node) {
        const filename = context.getFilename?.() ?? context.filename ?? "<unknown>";
        if (!filename || filename === "<input>" || filename === "<unknown>") return;

        // Normalize path separators for Windows compatibility
        const normalizedPath = filename.replaceAll("\\", "/");

        // Check if file is under src/app but not in _shared folder or api folder
        if (
          normalizedPath.includes("/src/app/") &&
          !normalizedPath.includes("/_shared/") &&
          !normalizedPath.includes("/api/")
        ) {
          // Get just the filename without path
          const basename = normalizedPath.split("/").pop();

          // Skip special files that don't need to follow the naming convention
          const excludedFiles = ["routes.ts", "__root.tsx"];
          if (excludedFiles.includes(basename)) {
            return;
          }

          // Skip files that are already .layout. or .page. files
          if (!normalizedPath.includes(".layout.") && !normalizedPath.includes(".page.")) {
            context.report({
              node,
              messageId: "invalidFilename",
              data: { filename: basename },
            });
          }
        }
      },
    };
  },
};

/**
 * Rule: enforce-jsx-attribute-camelcase
 * Disallow kebab-case JSX attribute names within SVG elements and auto-fix them to camelCase
 * - Ignores data-* and aria-* (valid as-is in JSX)
 * - Ignores custom elements (<my-element />) where dashed attributes may be intended
 */
const enforceJsxAttributeCamelCase = {
  meta: {
    type: "suggestion",
    fixable: "code",
    docs: {
      description:
        "Disallow kebab-case JSX attribute names and auto-fix them to camelCase (useful for SVG in React).",
    },
    messages: {
      kebabCase: "JSX attribute '{{name}}' should be camelCased as '{{fixed}}'.",
    },
  },
  create(context) {
    let svgDepth = 0;

    function toCamelCase(name) {
      const [first, ...rest] = name.split("-");
      return [
        first,
        ...rest.map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part)),
      ].join("");
    }

    function getOpeningElementName(openingElement) {
      if (!openingElement?.name) return null;
      if (openingElement.name.type === "JSXIdentifier") return openingElement.name.name;
      // Ignore namespaced names like xlink:href (JSXNamespacedName)
      return null;
    }

    function isIgnoredAttribute(name) {
      return name.startsWith("data-") || name.startsWith("aria-");
    }

    return {
      JSXElement(node) {
        const name = getOpeningElementName(node.openingElement);
        if (name === "svg") svgDepth += 1;
      },
      "JSXElement:exit": function (node) {
        const name = getOpeningElementName(node.openingElement);
        if (name === "svg") svgDepth -= 1;
      },
      JSXAttribute(node) {
        if (node.name?.type !== "JSXIdentifier") return;

        const rawName = node.name.name;
        if (!rawName.includes("-")) return;
        if (isIgnoredAttribute(rawName)) return;

        const openingElement = node.parent;
        const elementName = getOpeningElementName(openingElement);
        // Skip custom elements (<my-element />) entirely
        if (elementName?.includes("-")) return;

        // Only enforce within an <svg> tree (keeps this rule focused and low-noise)
        if (svgDepth <= 0) return;

        const fixed = toCamelCase(rawName);
        if (fixed === rawName) return;

        context.report({
          node: node.name,
          messageId: "kebabCase",
          data: { name: rawName, fixed },
          fix(fixer) {
            return fixer.replaceText(node.name, fixed);
          },
        });
      },
    };
  },
};

/**
 * Rule: no-jsx-short-circuit
 * Disallow using && for conditional rendering in JSX expressions.
 * Use a ternary (condition ? <X /> : null) or an IIFE instead.
 */
const noJsxShortCircuit = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow short-circuit && expressions inside JSX. Use a ternary or IIFE instead.",
    },
    messages: {
      noShortCircuit:
        "Avoid using && for conditional rendering in JSX. Use a ternary (condition ? <JSX /> : null) or an IIFE pattern instead.",
    },
  },
  create(context) {
    return {
      LogicalExpression(node) {
        if (node.operator !== "&&") return;

        // Skip if this && is nested inside another && (avoid duplicate reports)
        if (node.parent?.type === "LogicalExpression" && node.parent.operator === "&&") return;

        // Check ancestors for JSXExpressionContainer
        const ancestors = context.sourceCode.getAncestors(node);
        for (let i = ancestors.length - 1; i >= 0; i--) {
          const ancestor = ancestors[i];
          if (ancestor.type === "JSXExpressionContainer") {
            context.report({ node, messageId: "noShortCircuit" });
            return;
          }
          // Stop at function boundaries
          if (
            ancestor.type === "ArrowFunctionExpression" ||
            ancestor.type === "FunctionExpression" ||
            ancestor.type === "FunctionDeclaration"
          ) {
            return;
          }
        }
      },
    };
  },
};

const plugin = {
  meta: {
    name: "custom",
  },
  rules: {
    "enforce-app-file-naming": enforceAppFileNaming,
    "enforce-jsx-attribute-camelcase": enforceJsxAttributeCamelCase,
    "no-jsx-short-circuit": noJsxShortCircuit,
  },
};

export default plugin;
