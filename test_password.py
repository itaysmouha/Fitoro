import bcrypt

password = "password123"
hash_from_db = "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyLhK7nD0z/6"

result = bcrypt.checkpw(password.encode('utf-8'), hash_from_db.encode('utf-8'))
print(f"Password verification result: {result}")
