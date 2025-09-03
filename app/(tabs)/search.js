import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const categories = [
  { id: "1", name: "Mobiles", icon: "phone-portrait" },
  { id: "2", name: "Electronics", icon: "desktop" },
  { id: "3", name: "Vehicles", icon: "car" },
  { id: "4", name: "Property", icon: "home" },
  { id: "5", name: "Jobs", icon: "briefcase" },
  { id: "6", name: "Services", icon: "construct" },
  { id: "7", name: "Fashion", icon: "shirt" },
  { id: "8", name: "Pets", icon: "paw" },
  { id: "9", name: "Sports", icon: "football" },
  { id: "10", name: "Books & Hobbies", icon: "book" },
];

const SearchScreen = () => {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Ionicons name={item.icon} size={28} color="#00A859" />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="gray" />
        <TextInput
          placeholder="What are you looking for?"
          style={styles.searchInput}
        />
      </View>

      {/* Location */}
      <TouchableOpacity style={styles.locationBox}>
        <Ionicons name="location-outline" size={18} color="#00A859" />
        <Text style={styles.locationText}>All of Sri Lanka</Text>
        <Ionicons name="chevron-down" size={18} color="gray" />
      </TouchableOpacity>

      {/* Categories grid */}
      <FlatList
        data={categories}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={3}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
  },
  locationBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 16,
    backgroundColor: "#fff",
    justifyContent: "space-between",
  },
  locationText: {
    flex: 1,
    marginLeft: 6,
    fontSize: 14,
    color: "#333",
  },
  grid: {
    paddingBottom: 20,
  },
  categoryCard: {
    flex: 1,
    height: 90,
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    margin: 5,
  },
  categoryText: {
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
  },
});

export default SearchScreen;
