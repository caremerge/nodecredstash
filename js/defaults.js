'use strict';

module.exports = {
  DEFAULT_REGION: 'us-east-1',
  DEFAULT_TABLE: 'credential-store',
  DEFAULT_KMS_KEY: 'alias/credstash',
  PAD_LEN: 19,
  DEFAULT_DIGEST: 'SHA256',
  // DynamoDB caps an item at 400 KB, so no stored base64 attribute can be longer.
  MAX_B64_LENGTH: 400 * 1024,
};
