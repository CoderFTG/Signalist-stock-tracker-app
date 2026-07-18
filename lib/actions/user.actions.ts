'use server';

import {connectToDatabase} from "@/database/mongoose";

export const getAllUsersForNewsEmail = async () => {
    try {
        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if(!db) throw new Error('Mongoose connection not connected');

        const users = await db.collection('user').find(
            {
                email: { $exists: true, $ne: null },
                // Only include users who have not opted out of the newsletter.
                // Existing users without the field keep receiving it.
                newsletterSubscribed: { $ne: false },
            },
            { projection: { _id: 1, id: 1, email: 1, name: 1, country:1 }}
        ).toArray();

        return users.filter((user) => user.email && user.name).map((user) => ({
            id: user.id || user._id?.toString() || '',
            email: user.email,
            name: user.name
        }))
    } catch (e) {
        console.error('Error fetching users for news email:', e)
        return []
    }
}

export const updateNewsletterPreference = async (
    { email, subscribed }: { email: string; subscribed: boolean }
) => {
    try {
        if (!email) throw new Error('Email is required');

        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('Mongoose connection not connected');

        const result = await db.collection('user').updateOne(
            { email },
            { $set: { newsletterSubscribed: subscribed, updatedAt: new Date() } }
        );

        if (result.matchedCount === 0) {
            return { success: false, error: 'User not found' };
        }

        return { success: true, subscribed };
    } catch (e) {
        console.error('Error updating newsletter preference:', e);
        return { success: false, error: 'Failed to update newsletter preference' };
    }
};

export const getNewsletterPreference = async (
    { email }: { email: string }
) => {
    try {
        if (!email) throw new Error('Email is required');

        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('Mongoose connection not connected');

        const user = await db.collection('user').findOne(
            { email },
            { projection: { newsletterSubscribed: 1 } }
        );

        if (!user) return { success: false, error: 'User not found' };

        // Default to subscribed when the field has never been set.
        const subscribed = user.newsletterSubscribed !== false;
        return { success: true, subscribed };
    } catch (e) {
        console.error('Error fetching newsletter preference:', e);
        return { success: false, error: 'Failed to fetch newsletter preference' };
    }
};

export const unsubscribeFromNewsletter = async (
    { email, token }: { email: string; token: string }
) => {
    try {
        const { verifyUnsubscribeToken } = await import("@/lib/unsubscribe");

        if (!email || !token) return { success: false, error: 'Missing email or token' };
        if (!verifyUnsubscribeToken(email, token)) {
            return { success: false, error: 'Invalid or expired unsubscribe link' };
        }

        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('Mongoose connection not connected');

        const result = await db.collection('user').updateOne(
            { email },
            { $set: { newsletterSubscribed: false, updatedAt: new Date() } }
        );

        if (result.matchedCount === 0) {
            return { success: false, error: 'User not found' };
        }

        return { success: true };
    } catch (e) {
        console.error('Error unsubscribing from newsletter:', e);
        return { success: false, error: 'Failed to unsubscribe' };
    }
};

export const resubscribeToNewsletter = async (
    { email, token }: { email: string; token: string }
) => {
    try {
        const { verifyUnsubscribeToken } = await import("@/lib/unsubscribe");

        if (!email || !token) return { success: false, error: 'Missing email or token' };
        if (!verifyUnsubscribeToken(email, token)) {
            return { success: false, error: 'Invalid or expired link' };
        }

        const mongoose = await connectToDatabase();
        const db = mongoose.connection.db;
        if (!db) throw new Error('Mongoose connection not connected');

        const result = await db.collection('user').updateOne(
            { email },
            { $set: { newsletterSubscribed: true, updatedAt: new Date() } }
        );

        if (result.matchedCount === 0) {
            return { success: false, error: 'User not found' };
        }

        return { success: true };
    } catch (e) {
        console.error('Error re-subscribing to newsletter:', e);
        return { success: false, error: 'Failed to re-subscribe' };
    }
};
