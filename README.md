This is an basic example of integrating the Helpcrunch widget into ReactNative application.

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Prepare your widget

The demo uses [@helpcrunch/react-native-sdk](https://www.npmjs.com/package/@helpcrunch/react-native-sdk) 1.0 and `react-native-webview`.
Paste your {organization} & {appId} into the file ./components/Helpcrunch.js:

```js
<HelpCrunchWidget
  organization="PASTE_YOUR_ORGANIZATION_HERE"
  appId="PASTE_YOUR_APPID_HERE"
  shownStyle={{top: insets.top, bottom: insets.bottom}}
  onReady={onReady}
  onError={error => console.log('onError - ' + JSON.stringify(error))}
  onNewUnreadChat={count => {
    unreadChats.value = count;
  }}
/>
```

- `organization`: your subdomain, as in `your-organization.helpcrunch.com`.
- `appId`: the application id from the web widget's installation snippet (Settings → Channels → Website widget).

`HelpCrunchWidget` is mounted once, in `App.js` above the app's screens. The chat button in the bottom menu calls
`HelpCrunch.openChat()` and shows the number of unread chats. The Methods screen calls the other methods of
`HelpCrunch` and shows how each call ended.

## Step 2: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 3: Generate icons

To generate icons from .svg files, run the following command from the root of your React Native project:

```sh
# Using npm
npm run generate-images

# OR using Yarn
yarn generate-images
```

## Step 4: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.
