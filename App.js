import {NavigationContainer} from '@react-navigation/native';
import React from 'react';
import {View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

import Router from './router';
import Menu from './components/Menu';
import Helpcrunch from './components/Helpcrunch';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex: 1, position: 'relative'}}>
        <NavigationContainer>
          <View style={{flex: 1}}>
            <Router />
          </View>
          <Menu />
        </NavigationContainer>
      </SafeAreaView>
      {/* Outside the safe area view: the widget covers the whole screen while the chat is open. */}
      <Helpcrunch />
    </SafeAreaProvider>
  );
}

export default App;
