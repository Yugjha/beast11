// src/app/api/auth/register/route.js
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';

// For demo purposes, we'll use in-memory storage
// In production, use MongoDB
const users = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, password, referralCode } = body;

    // Validation
    if (!name || !email || !phone || !password) {
      return NextResponse.json(
        { success: false, error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const existingUser = users.find(u => u.email === email || u.phone === phone);
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User already exists with this email or phone' },
        { status: 400 }
      );
    }

    // Create user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      password, // In production, hash this!
      balance: 100, // Welcome bonus
      totalWinnings: 0,
      contestsPlayed: 0,
      contestsWon: 0,
      level: 'Bronze',
      xp: 0,
      referralCode: name.substring(0, 3).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase(),
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || 'beast11-secret-key',
      { expiresIn: '7d' }
    );

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json({
      success: true,
      message: 'Registration successful! Welcome bonus of ₹100 added.',
      data: {
        user: userWithoutPassword,
        token
      }
    }, { status: 201 });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'Registration failed' },
      { status: 500 }
    );
  }
}