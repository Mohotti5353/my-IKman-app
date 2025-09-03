import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ChatScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <MaterialCommunityIcons name="chat-processing-outline" size={80} color="#ddd" />
        <Text style={styles.noChatsText}>No conversations yet!</Text>
        <Text style={styles.subText}>
          Click "Chat" on an ad or post your own ad to start chatting.
        </Text>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Browse ads</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.postAdButton]}>
          <Text style={styles.postAdButtonText}>Post an ad!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  noChatsText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'gray',
    marginTop: 10,
  },
  subText: {
    fontSize: 14,
    color: 'lightgray',
    textAlign: 'center',
    marginTop: 5,
  },
  button: {
    width: '100%',
    backgroundColor: '#eee',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
  },
  postAdButton: {
    backgroundColor: '#4CAF50',
  },
  postAdButtonText: {
    color: '#fff',
  },
});

export default ChatScreen;