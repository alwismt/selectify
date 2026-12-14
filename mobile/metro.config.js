const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '..');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];
config.resolver.disableHierarchicalLookup = true;

// Monorepo flat lookup would resolve webidl-conversions to the workspace
// root copy (v8), which evaluates bare `SharedArrayBuffer` at module load
// and crashes Hermes. Expo's URL stack (whatwg-url-without-unicode)
// depends on the nested Hermes-safe v5 — force that resolution.
const webidlConversionsV5 = path.resolve(
  workspaceRoot,
  'node_modules/whatwg-url-without-unicode/node_modules/webidl-conversions'
);

config.resolver.extraNodeModules = {
  ...(config.resolver.extraNodeModules || {}),
  'webidl-conversions': webidlConversionsV5,
};

const defaultResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'webidl-conversions') {
    return {
      filePath: path.join(webidlConversionsV5, 'lib', 'index.js'),
      type: 'sourceFile',
    };
  }
  if (defaultResolveRequest) {
    return defaultResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
