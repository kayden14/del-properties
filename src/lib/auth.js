import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import prisma from './prisma';

const DEMO_USERS = [
  {
    id: 'demo-admin-1',
    email: 'admin@delproperties.com',
    firstName: 'Admin',
    lastName: 'Danethicals',
    role: 'ADMIN',
    phone: '+2348001234567',
    avatar: null,
  },
  {
    id: 'demo-owner-1',
    email: 'owner@example.com',
    firstName: 'Adebayo',
    lastName: 'Ogunlade',
    role: 'OWNER',
    phone: '+2348012345678',
    avatar: null,
  },
  {
    id: 'demo-owner-2',
    email: 'owner2@example.com',
    firstName: 'Funke',
    lastName: 'Adeyemi',
    role: 'OWNER',
    phone: '+2348023456789',
    avatar: null,
  },
  {
    id: 'demo-buyer-1',
    email: 'buyer@example.com',
    firstName: 'Chioma',
    lastName: 'Nwankwo',
    role: 'USER',
    phone: '+2348045678901',
    avatar: null,
  },
];

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter email and password');
        }

        const cleanEmail = credentials.email.trim().toLowerCase();
        let user = null;
        let dbAvailable = true;

        try {
          user = await prisma.user.findUnique({
            where: { email: cleanEmail },
          });
        } catch (err) {
          console.warn('Auth DB lookup failed, falling back to demo accounts:', err.message);
          dbAvailable = false;
        }

        if (dbAvailable && user) {
          const isValid = await bcrypt.compare(credentials.password, user.password);
          if (!isValid) {
            throw new Error('Invalid password');
          }

          return {
            id: user.id,
            email: user.email,
            name: `${user.firstName} ${user.lastName}`,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            phone: user.phone,
            avatar: user.avatar,
          };
        }

        // Fallback for demo accounts when DB is not connected (e.g. initial Vercel deployment)
        const demoUser = DEMO_USERS.find((u) => u.email === cleanEmail);
        if (demoUser && credentials.password === 'password123') {
          return {
            id: demoUser.id,
            email: demoUser.email,
            name: `${demoUser.firstName} ${demoUser.lastName}`,
            firstName: demoUser.firstName,
            lastName: demoUser.lastName,
            role: demoUser.role,
            phone: demoUser.phone,
            avatar: demoUser.avatar,
          };
        }

        if (!user) {
          throw new Error('No account found with this email');
        }

        throw new Error('Invalid credentials');
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.firstName = user.firstName;
        token.lastName = user.lastName;
        token.phone = user.phone;
        token.avatar = user.avatar;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.firstName = token.firstName;
        session.user.lastName = token.lastName;
        session.user.phone = token.phone;
        session.user.avatar = token.avatar;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  secret: process.env.NEXTAUTH_SECRET || 'delproperties-prod-fallback-secret-2026',
};

export default NextAuth(authOptions);
