import base64
import hashlib
import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
def aes_encrypt(message):
    key = hashlib.sha256(os.environ["key_crypt"].encode("utf-8")).digest()
    nonce = os.urandom(12)
    ct = AESGCM(key).encrypt(nonce, message.encode("utf-8"), None)
    return base64.b64encode(nonce + ct).decode("utf-8")

