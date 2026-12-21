import React from 'react';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {HelpCrunch, HelpCrunchWidget} from '@helpcrunch/react-native-sdk';
import {isWidgetActive, unreadChats} from '../store';

const Helpcrunch = () => {
  const insets = useSafeAreaInsets();

  // The widget is ready: identify the user. A real app passes its own user and, if the organization requires it,
  // the user signature.
  const onReady = () => {
    isWidgetActive.value = true;
    HelpCrunch.userAuth({user_id: 'test_user'}).catch(error => {
      console.log('userAuth failed - ' + error.code);
    });
  };

  return (
    <HelpCrunchWidget
      organization="PASTE_YOUR_ORGANIZATION_HERE"
      appId="PASTE_YOUR_APPID_HERE"
      // The open chat covers the whole screen: keep it inside the safe area.
      shownStyle={{top: insets.top, bottom: insets.bottom}}
      onReady={onReady}
      onError={error => console.log('onError - ' + JSON.stringify(error))}
      onNewUnreadChat={count => {
        unreadChats.value = count;
      }}
      onChatOpen={() => console.log('onChatOpen')}
      onChatClose={() => console.log('onChatClose')}
      onCustomerMessage={message => console.log('onCustomerMessage - ' + JSON.stringify(message))}
      onAgentMessage={message => console.log('onAgentMessage - ' + JSON.stringify(message))}
    />
  );
};

export default Helpcrunch;
