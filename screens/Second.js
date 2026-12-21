import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {HelpCrunch} from 'rn-helpcrunch';
import {useSignalEffect} from '@preact/signals-react';
import {lastResult} from '../store';

// Each button calls one method of the SDK. Every method but isChatVisible returns a promise, rejected with an HCError
// (method, code, errors, reason) when the widget did not run the call.
const methods = [
  ['openChat', () => HelpCrunch.openChat()],
  ['closeChat in 5 s', () => new Promise((resolve) => setTimeout(resolve, 5000)).then(() => HelpCrunch.closeChat())],
  ['isChatVisible', () => Promise.resolve(HelpCrunch.isChatVisible())],
  ['userAuth', () => HelpCrunch.userAuth({user_id: 'test_user', name: 'Test User'})],
  ['updateUser', () => HelpCrunch.updateUser({name: 'Test User 2'})],
  ['logout', () => HelpCrunch.logout()],
  ['trackEvent', () => HelpCrunch.trackEvent('demo_button', {source: 'demo'})],
  ['sendUserMessage', () => HelpCrunch.sendUserMessage('This is user message')],
  ['typeUserMessage', () => HelpCrunch.typeUserMessage('This is user message')],
  ['openKBArticle', () => HelpCrunch.openKBArticle({articleId: 1, lang: 'en'})],
  ['setLocalization - uk', () => HelpCrunch.setLocalization('uk')],
  ['setLocalization - en', () => HelpCrunch.setLocalization('en')],
  ['getUnreadChatsNumber', () => HelpCrunch.getUnreadChatsNumber()],
];

const Second = () => {
  const [result, setResult] = useState('');

  useSignalEffect(() => {
    setResult(lastResult.value);
  });

  const call = (name, run) => {
    lastResult.value = `${name}: waiting`;
    run().then(
      (value) => {
        lastResult.value = `${name}: done${value === undefined ? '' : ` (${JSON.stringify(value)})`}`;
      },
      (error) => {
        lastResult.value = `${name}: failed (${error.code})`;
      },
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.result}>{result || 'Press a method'}</Text>
      <ScrollView contentContainerStyle={styles.list}>
        {methods.map(([name, run]) => (
          <Pressable key={name} style={styles.method_button} onPress={() => call(name, run)}>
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
    padding: 12,
    color: '#555',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  list: {
    padding: 20,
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
