// Firestore initialization script - run once to set up database structure
// Usage: node firebaseFunctions/init-firestore.js

const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');

// Initialize app with service account
// You need to set GOOGLE_APPLICATION_CREDENTIALS environment variable
// Or provide the path to your service account key file

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.applicationDefault()
    });
  } catch (e) {
    console.error('Failed to initialize Firebase:', e.message);
    process.exit(1);
  }
}

const db = admin.firestore();

async function initializeDatabase() {
  console.log('Initializing Firestore database...');

  try {
    // Create collection structure (Firestore collections are created automatically on first document write)
    // We can create a few initial documents for reference

    // Initialize settings document
    const settingsRef = db.collection('settings').doc('appSettings');
    await settingsRef.set({
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      appName: 'Herbal Glow Apothecary',
      whatsappEnabled: true,
      notificationConfig: {
        orderPlaced: true,
        orderConfirmed: true,
        orderShipped: true
      }
    }, { merge: true });

    console.log('✓ Settings document created');

    // Create indexes (these need to be created in Firebase console or via gcloud)
    console.log('\n📝 Next steps:');
    console.log('1. Set Facebook app credentials:');
    console.log('   firebase functions:config:set whatsapp.token="YOUR_WHATSAPP_TOKEN"');
    console.log('   firebase functions:config:set whatsapp.phone_id="YOUR_PHONE_ID"');
    console.log('');
    console.log('2. Create Firestore indexes in Firebase Console:');
    console.log('   - orders.status (single field)');
    console.log('   - orders.customerPhone (single field)');
    console.log('   - orders.vendorPhone (single field)');
    console.log('');
    console.log('3. Enable WhatsApp Business API:');
    console.log('   - Get access token from Meta Business Manager');
    console.log('   - Verify phone number');
    console.log('   - Configure webhook URL');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initializeDatabase();