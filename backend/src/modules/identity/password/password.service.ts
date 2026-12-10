import { argon2, randomBytes, timingSafeEqual } from 'node:crypto';

import { Injectable } from '@nestjs/common';

import { assertPasswordAllowed, isPasswordShapeValid } from './password-policy.js';

const MEMORY = 65536;
const PASSES = 3;
const PARALLELISM = 1;
const SALT_LENGTH = 16;
const TAG_LENGTH = 32;

const PHC_PREFIX = '$argon2id$v=19$m=65536,t=3,p=1';

const PHC_PATTERN = /^\$argon2id\$v=19\$m=65536,t=3,p=1\$([A-Za-z0-9+/]{22})\$([A-Za-z0-9+/]{43})$/;

function encodeBase64(value: Buffer): string {
  return value.toString('base64').replace(/=+$/, '');
}

function derivePassword(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    argon2(
      'argon2id',
      {
        message: password,
        nonce: salt,
        memory: MEMORY,
        passes: PASSES,
        parallelism: PARALLELISM,
        tagLength: TAG_LENGTH,
      },
      (error, tag) => {
        if (error) {
          reject(new Error('No se pudo procesar la contraseña.'));

          return;
        }

        resolve(tag);
      }
    );
  });
}

@Injectable()
export class PasswordService {
  async hash(password: string): Promise<string> {
    assertPasswordAllowed(password);

    const salt = randomBytes(SALT_LENGTH);
    const tag = await derivePassword(password, salt);

    return `${PHC_PREFIX}$${encodeBase64(salt)}$${encodeBase64(tag)}`;
  }

  async verify(password: string, encoded: string): Promise<boolean> {
    if (!isPasswordShapeValid(password)) {
      return false;
    }

    const match = PHC_PATTERN.exec(encoded);

    if (!match || match[0] !== encoded) {
      return false;
    }

    const saltText = match[1]!;
    const tagText = match[2]!;

    const salt = Buffer.from(saltText, 'base64');
    const expected = Buffer.from(tagText, 'base64');

    if (encodeBase64(salt) !== saltText || encodeBase64(expected) !== tagText) {
      return false;
    }

    const actual = await derivePassword(password, salt);

    return timingSafeEqual(actual, expected);
  }
}
