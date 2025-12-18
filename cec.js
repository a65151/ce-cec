

import xapi from 'xapi';

// Monitor standby state and send the corresponding CEC command
xapi.status.on('Standby.State', (state) => {
  switch (state) {
    case 'Standby':
      console.log('System entering standby — will send Inactive Source Request in 500 ms...');
      setTimeout(() => {
        console.log('Sending CEC Inactive Source Request now.');
        xapi.command('Video CEC Output SendInactiveSourceRequest', { ConnectorId: 1 });
      }, 500); // 500 ms delay
      break;

    case 'Off':
      console.log('System waking up — sending Active Source Request...');
      xapi.command('Video CEC Output SendActiveSourceRequest', { ConnectorId: 1 });
      break;

    default:
      console.log(`Standby state changed to: ${state}`);
  }
});

