import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {StatusBar, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

import Router from './router';
import Menu from './components/Menu';
import Helpcrunch from './components/Helpcrunch';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <View style={{flex: 1}}>
        <SafeAreaView style={{flex: 1}}>
          <NavigationContainer>
            <View style={{flex: 1}}>
              <Router />
            </View>
            <Menu />
          </NavigationContainer>
        </SafeAreaView>
        {/* Mounted once, above the app's screens: it keeps the widget loaded while the chat is closed. */}
        <Helpcrunch />
      </View>
    </SafeAreaProvider>
  );
}

export default App;
