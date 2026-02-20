import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function HomeScreen({ navigation }) {

  const [subjects, setSubjects] = useState([
    { id: 'TICT4242', name: 'Mobile Application Development', selected: false },
    { id: 'TICT4272', name: 'Applied Bio-Informatics', selected: false },
    { id: 'TICT4262', name: 'Cloud Application Development', selected: false },
    { id: 'TICT4253', name: 'Intelligent Systems', selected: false },
  ]);

  // Select / Unselect subject
  const toggleSubject = (id) => {
    setSubjects(
      subjects.map((item) =>
        item.id === id
          ? { ...item, selected: !item.selected }
          : item
      )
    );
  };

  // Proceed button
  const handleProceed = () => {

    // Get selected subjects
    const selectedSubjects = subjects
      .filter((item) => item.selected)
      .map((item) => item.name);

    // Validation
    if (selectedSubjects.length === 0) {
      Alert.alert('Error', 'Please select at least one subject');
      return;
    }

    // Navigate with data
    navigation.navigate('Record', {
      selectedSubjects: selectedSubjects,
      userRegNumber: '2019ICTS151', // (Temporary - can be replaced from Login)
    });
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Select Subjects</Text>

      {subjects.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={item.selected ? styles.selectedBox : styles.box}
          onPress={() => toggleSubject(item.id)}
        >
          <Text style={styles.text}>{item.name}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={handleProceed}
      >
        <Text style={styles.buttonText}>Proceed</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f5f7fa',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  box: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#ccc',
  },

  selectedBox: {
    padding: 15,
    backgroundColor: '#cce5ff',
    borderRadius: 8,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#007AFF',
  },

  text: {
    fontSize: 16,
  },

  button: {
    backgroundColor: '#28a745',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

});