import React from 'react';
import {HelpCrunchWidget} from 'rn-helpcrunch';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {isWidgetReady, unreadChats, lastResult} from '../store';

// The widget is mounted once, above the app's screens. It stays loaded while the chat is closed (unread chats and
// agent messages arrive) and takes the whole screen, inside the safe area, while the chat is open.
const Helpcrunch = () => {
  const insets = useSafeAreaInsets();

  return (
    <HelpCrunchWidget
      organization="PASTE_YOUR_ORGANIZATION_HERE"
      appId="PASTE_YOUR_APPID_HERE"
      // The person at start-up (optional). For a later person call HelpCrunch.userAuth.
      user={{user_id: 'test_user', name: 'Test User'}}
      shownStyle={{top: insets.top, bottom: insets.bottom}}
      onReady={() => {
        isWidgetReady.value = true;
      }}
      onNewUnreadChat={(count) => {
        unreadChats.value = count;
      }}
      onChatOpen={() => console.log('onChatOpen')}
      onChatClose={() => console.log('onChatClose')}
      onCustomerMessage={(message) => console.log('onCustomerMessage ' + JSON.stringify(message))}
      onAgentMessage={(message) => console.log('onAgentMessage ' + JSON.stringify(message))}
      onError={(error) => {
        lastResult.value = `onError: ${error.method ?? '-'} ${error.code}`;
      }}
    />
  );
};

export default Helpcrunch;
