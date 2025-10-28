const mongoose = require('mongoose');

async function testConnection() {
  try {
    await mongoose.connect('mongodb://localhost:27017/archgreen');
    console.log('✅ MongoDB connection successful!');
    
    // Create a test document
    const testSchema = new mongoose.Schema({
      test: String,
      timestamp: { type: Date, default: Date.now }
    });
    
    const Test = mongoose.model('Test', testSchema);
    await Test.create({ test: 'Connection test successful' });
    
    console.log('✅ Test document created successfully!');
    
    // Clean up
    await mongoose.connection.dropDatabase();
    console.log('✅ Test database cleaned up');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

testConnection();