// Refer to the online docs for more details:
// https://nightwatchjs.org/gettingstarted/configuration/
//

//  _   _  _         _      _                     _          _
// | \ | |(_)       | |    | |                   | |        | |
// |  \| | _   __ _ | |__  | |_ __      __  __ _ | |_   ___ | |__
// | . ` || | / _` || '_ \ | __|\ \ /\ / / / _` || __| / __|| '_ \
// | |\  || || (_| || | | || |_  \ V  V / | (_| || |_ | (__ | | | |
// \_| \_/|_| \__, ||_| |_| \__|  \_/\_/   \__,_| \__| \___||_| |_|
//             __/ |
//            |___/
require('dotenv').config();
const path = require('path');
module.exports = {
  // An array of folders (excluding subfolders) where your tests are located;
  // if this is not specified, the test source must be passed as the second argument to the test runner.
  src_folders: ['test'],
  end_session_on_fail:false,

  // See https://nightwatchjs.org/guide/concepts/page-object-model.html
  page_objects_path: ['nightwatch/page-objects','pages'],

  // See https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-commands.html
  custom_commands_path: ['nightwatch/custom-commands','commands'],
  // See https://nightwatchjs.org/guide/extending-nightwatch/adding-custom-assertions.html
  custom_assertions_path: ['nightwatch/custom-assertions',"commands/assertions"],

  // See https://nightwatchjs.org/guide/extending-nightwatch/adding-plugins.html
  plugins: [],
  
  // See https://nightwatchjs.org/guide/concepts/test-globals.html
  globals_path: 'globals/global.js',
  
  // Set this to true to disable bounding boxes on terminal output. Useful when running in some CI environments.
  disable_output_boxes: false,
  waitForConditionTimeout: 10000,
  webdriver: {},

  // for logs
  // output_folder: 'reports',        // save test reports here
  // detailed_output: true,           // verbose step-by-step output
  // silent: false,                   // show all logs in terminal
  // output: true,                    // enable output


  // reuse_browser: true,
  // test_workers: false, // makes execution serialized
  test_workers: {
    enabled: false
  },

  test_settings: {
    default: {
      disable_error_log: false,
      launch_url: 'http://localhost',
      screenshots : {
        enabled : true,
        on_failure : true,
        on_error: true,
        path : "./allure-results/screens" 
      },
      globals: {
        username: process.env.UNICORN_USER,
        password: process.env.UNICORN_PASS
      },

      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: [
            '--disable-save-password-bubble',
            '--disable-features=PasswordLeakDetection',
          ],
          prefs: {
             'credentials_enable_service': false,
            'profile.password_manager_enabled': false,
            'profile.password_manager_leak_detection': false, 
            'profile.default_content_setting_values.notifications': 2,
          },
        },
      },
      
      webdriver: {
        start_process: true,
        server_path: require('chromedriver').path,
        log_path: path.join(__dirname, 'logs', 'webdriverlogs'), 
        port:4444,
        cli_args: [
          `--log-path=${path.join(path.join(__dirname, 'logs', 'webdriverlogs'), 'chromedriver.log')}`,  
          '--log-level=ALL'                                       
        ]
      },
      
    },
    
    firefox: {
       desiredCapabilities: {
        browserName: 'firefox',
        alwaysMatch: {
          acceptInsecureCerts: true,
          'moz:firefoxOptions': {
            args: [
              // '-headless',
              // '-verbose'
            ]
          }
        }
      },
      webdriver: {
        start_process: true,
        server_path: '',
        cli_args: [
          // very verbose geckodriver logs
          // '-vv'
        ]
      }
    },
    
    chrome: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          // More info on Chromedriver: https://sites.google.com/a/chromium.org/chromedriver/
          args: [
            //'--no-sandbox',
            //'--ignore-certificate-errors',
            //'--allow-insecure-localhost',
            //'--headless=new'
          ]
        }
      },

      webdriver: {
        start_process: true,
        server_path: '',
        cli_args: [
          // --verbose
        ]
      }
    },
    
    edge: {
      desiredCapabilities: {
        browserName: 'MicrosoftEdge',
        'ms:edgeOptions': {
          // More info on EdgeDriver: https://docs.microsoft.com/en-us/microsoft-edge/webdriver-chromium/capabilities-edge-options
          args: [
            //'--headless=new'
          ]
        }
      },

      webdriver: {
        start_process: true,
        server_path: '',
        cli_args: [
          // --verbose
        ]
      }
    },
    
  },
  
  usage_analytics: {
    enabled: true,
    log_path: './logs/analytics',
    client_id: '026a5323-c93d-4dba-a5fa-fa5378ac225f'
  }
  
};
