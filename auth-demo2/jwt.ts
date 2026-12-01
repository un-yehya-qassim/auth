import jwt from 'jsonwebtoken';

const secret = 'some-strong-secret';
const token = jwt.sign({ userId: 1 }, secret, { expiresIn: '1h' });
console.log('Token', token);

try {
    const payload = jwt.verify(token, 'some-strong-sakuhsasecret');
    console.log('Verified token', payload);
} catch (error) {
    console.log('Error verifying a token', (error as Error).message);
}


