import argon2 from 'argon2';

const password = 'Yehya@123';

const passwordHash = await argon2.hash(password);
const passwordHash2 = await argon2.hash(password);
console.log('Actual password', password);
console.log('Hashed password', passwordHash);
console.log('Hashed password 2', passwordHash2);

const enteredPassword = 'Yehya@121';
const match = await argon2.verify(passwordHash, enteredPassword);
console.log('Match', match);