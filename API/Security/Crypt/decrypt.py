import base64
import hashlib
import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def aes_decrypt(token):
    key = hashlib.sha256(os.environ["key_crypt"].encode("utf-8")).digest()
    data = base64.b64decode(token)
    return AESGCM(key).decrypt(data[:12], data[12:], None).decode("utf-8")
    