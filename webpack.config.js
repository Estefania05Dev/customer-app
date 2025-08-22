// // const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

// // module.exports = withModuleFederationPlugin({

// //   name: 'customer-app',

// //   exposes: {
// //     './Component': './src/app/app.component.ts',
// //   },

// //   shared: {
// //     ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
// //   },

// // });


// // const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

// // module.exports = withModuleFederationPlugin({
// //   name: 'customerApp',
// //   exposes: {
// //     './CustomerRoutes': './src/app/customer/routes.ts',
// //   },
// //   shared: {
// //     ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
// //   },
// // });


// const { withModuleFederationPlugin, shareAll } = require('@angular-architects/module-federation/webpack');

// module.exports = withModuleFederationPlugin({
//   name: 'customerApp',
//   filename: 'remoteEntry.js', // esto define el nombre del archivo generado
//   exposes: {
//      './CustomerListModule': './src/app/customer/customer-list/customer-list.module.ts',
//     //'./CustomerListComponent': './src/app/customer/customer-list/customer-list.component.ts',
//   },
//   shared: {
//     ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
//   },
// });

const { withModuleFederationPlugin, shareAll } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'customerApp',
  filename: 'remoteEntry.js',
  exposes: {
    './CustomerListComponent': './src/app/customer/customer-list/customer-list.component.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});
