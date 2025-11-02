'use server';

import { cookies } from 'next/headers';
import {
  getUserByUsername,
  createUser as createNewUser,
  getUserById,
} from '@/lib/data';
import type { User } from '@/lib/definitions';

const COOKIE_NAME = 'reya_session';

export async function login(
  prevState: { error: string } | undefined,
  formData: FormData
) {
  const username = formData.get('username') as string;
  const password = formData.get('password') as string;

  if (!username || !password) {
    return { error: 'Please enter both username and password.' };
  }

  const user = getUserByUsername(username);

  if (!user || user.passwordHash !== password) {
    return { error: 'Invalid username or password.' };
  }

  cookies().set(COOKIE_NAME, user.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });

  return { error: '', user };
}

export async function register(
  prevState: { error: string } | undefined,
  formData: FormData
) {
  const username = formData.get('username') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!username || !email || !password) {
    return { error: 'Please fill all fields.' };
  }

  const existingUser = getUserByUsername(username);
  if (existingUser) {
    return { error: 'Username already exists.' };
  }

  const newUser = createNewUser({
    username,
    email,
    passwordHash: password, // In a real app, hash this
  });

  if (!newUser) {
    return { error: 'Failed to create user.' };
  }

  cookies().set(COOKIE_NAME, newUser.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });

  return { error: '', user: newUser };
}

export async function logout() {
  cookies().delete(COOKIE_NAME);
}

export async function getCurrentUser(): Promise<User | null> {
  const userId = cookies().get(COOKIE_NAME)?.value;

  if (!userId) {
    return null;
  }

  const user = getUserById(userId);
  return user || null;
}
