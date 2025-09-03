import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Data for the list items
const accountItems = [
  { id: '1', title: 'My Ads', icon: 'tag-outline' },
  { id: '2', title: 'My membership', icon: 'credit-card-outline' },
  { id: '9', title: 'How to sell fast?', icon: 'rocket-launch-outline' },
  { id: '3', title: 'Favorites', icon: 'star-outline' },
  { id: '4', title: 'Saved searches', icon: 'bookmark-outline' },
  { id: '5', title: 'Phone Numbers', icon: 'phone-outline' },
  { id: '6', title: 'My Profile', icon: 'account-circle-outline' },
  { id: '7', title: 'Stay safe', icon: 'shield-check-outline' },
  { id: '8', title: 'FAQ', icon: 'help-circle-outline' },
];

const AccountScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Header with "Account" title and Settings icon */}
      <View style={styles.customHeader}>
        <Text style={styles.headerTitle}>Account</Text>
        <TouchableOpacity style={styles.settingsIcon}>
          <MaterialCommunityIcons name="cog-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Profile Name Section (white background) */}
      <View style={styles.profileNameSection}>
        <Text style={styles.profileName}>Nethmi Yashoda</Text>
      </View>

      {/* List Items */}
      <ScrollView>
        {accountItems.map(item => (
          <TouchableOpacity key={item.id} style={styles.listItem}>
            <View style={styles.iconContainer}>
              <MaterialCommunityIcons name={item.icon} size={24} color="#8E8E93" />
            </View>
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  customHeader: {
    backgroundColor: '#4CAF50',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0, // Handle Android status bar
    paddingHorizontal: 20,
    paddingBottom: 19, // Adjusted padding for better visual
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  settingsIcon: {
    padding: 5,
  },
  profileNameSection: {
    backgroundColor: '#fff',
    paddingVertical: 15, // Adjusted padding
    paddingHorizontal: 20,
    borderBottomWidth: 1, // Optional: Add a subtle line below the name
    borderBottomColor: '#f0f0f0',
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333', // Changed color to match typical text on white background
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  iconContainer: {
    marginRight: 20,
    width: 24,
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
});

export default AccountScreen;