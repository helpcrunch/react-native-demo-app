import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {HelpCrunch} from '@helpcrunch/react-native-sdk';

// The widget's methods, as on the web: https://docs.helpcrunch.com/en/developers/methods
const methods = [
  ['openChat', () => HelpCrunch.openChat()],
  ['userAuth', () => HelpCrunch.userAuth({user_id: 'test_user'})],
  ['updateUser', () => HelpCrunch.updateUser({name: 'Test User', email: 'test_user@example.com'})],
  ['logout', () => HelpCrunch.logout()],
  ['setLocalization - uk', () => HelpCrunch.setLocalization('uk')],
  ['setLocalization - en', () => HelpCrunch.setLocalization('en')],
  ['typeUserMessage', () => HelpCrunch.typeUserMessage('This is user message')],
  ['sendUserMessage', () => HelpCrunch.sendUserMessage('This is user message')],
  ['openKBArticle', () => HelpCrunch.openKBArticle({articleId: 1, lang: 'en'})],
  ['trackEvent', () => HelpCrunch.trackEvent('demo_event', {source: 'react-native-demo'})],
  ['getUnreadChatsNumber', () => HelpCrunch.getUnreadChatsNumber()],
];

const Second = () => {
  const [result, setResult] = useState('');

  // Every method returns a promise; a call the widget did not run is rejected with an HCError.
  const run = (name, call) => {
    setResult(name + '…');
    call().then(
      value => setResult(name + ': done' + (value === undefined ? '' : ' - ' + JSON.stringify(value))),
      error => setResult(name + ': ' + error.code + (error.reason ? ' (' + error.reason + ')' : '')),
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.result}>{result || 'Press a method'}</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {methods.map(([name, call]) => (
          <Pressable key={name} style={styles.method_button} onPress={() => run(name, call)}>
            <Text style={styles.method_button_text}>{name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  result: {
    padding: 20,
    color: 'gray',
  },
  list: {
    paddingHorizontal: 20,
  },
  method_button: {
    marginBottom: 12,
    paddingTop: 8,
    paddingRight: 8,
    paddingBottom: 8,
    paddingLeft: 12,
    borderRadius: 3,
    backgroundColor: '#5184d8',
  },
  method_button_text: {
    color: '#ffffff',
  },
});

export default Second;
