import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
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

const PostAdScreen = () => {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Ionicons name={item.icon} size={28} color="#00A859" />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Post an ad</Text>
      <Text style={styles.subtitle}>Choose a category below</Text>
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
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    marginBottom: 16,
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

export default PostAdScreen;
