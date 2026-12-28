const { exec } = require('child_process');

function calculate(userInput) {
  return eval(userInput);
}

function ping(host) {
  exec('ping -c 1 ' + host);
}

module.exports = { calculate, ping };
