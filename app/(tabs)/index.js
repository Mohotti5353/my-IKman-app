import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, FlatList, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Dummy data for the grid of classified ads with updated image paths and titles
const adItems = [
  { id: '1', title: 'BMW', price: 'Rs 12,500', location: 'Colombo', image: require('../../assets/images/car.jpg') },
  { id: '2', title: 'Land for Sale', price: 'Rs 1,000,000', location: 'Horana', image: require('../../assets/images/house.jpg') }, // Changed location to Horana
  { id: '3', title: 'iPhone 13 Pro', price: 'Rs 280,000', location: 'Kandy', image: require('../../assets/images/iphone.jpg') },
  { id: '4', title: 'Mountain Bike', price: 'Rs 45,000', location: 'Galle', image: require('../../assets/images/mountain bike.jpg') },
  // Add more items here if needed
];

const HomeScreen = () => {
  const renderAdItem = ({ item }) => (
    <TouchableOpacity style={styles.adItemContainer}>
      <Image source={item.image} style={styles.adImage} />
      <View style={styles.adDetails}>
        <Text style={styles.adTitle}>{item.title}</Text>
        <Text style={styles.adPrice}>{item.price}</Text>
        <Text style={styles.adLocation}>{item.location}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ikman</Text>
        <TouchableOpacity style={styles.saveSearchButton}>
          <MaterialCommunityIcons name="content-save-outline" size={24} color="#333" /> {/* Save icon added */}
          <Text style={styles.saveSearchText}>Save search</Text>
        </TouchableOpacity>
        {/* Settings icon removed */}
      </View>

      {/* Ad Grid */}
      <FlatList
        data={adItems}
        renderItem={renderAdItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.adGrid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4CAF50', // Changed to green
  },
  saveSearchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
  },
  saveSearchText: {
    fontSize: 16,
    color: '#555',
    marginLeft: 5, // Added margin for spacing between icon and text
  },
  adGrid: {
    padding: 10,
  },
  adItemContainer: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },
  adImage: {
    width: '100%',
    height: 150,
  },
  adDetails: {
    padding: 10,
  },
  adTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  adPrice: {
    fontSize: 14,
    color: '#888',
    marginTop: 5,
  },
  adLocation: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});

export default HomeScreen;