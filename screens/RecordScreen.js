import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  Alert,
} from 'react-native';

export default function RecordScreen({ route, navigation }) {

  // Get data from Home screen
  const { selectedSubjects, userRegNumber } = route.params;

  const [name, setName] = useState('');
  const [examType, setExamType] = useState('Medical');

  // Payment details
  const payments = [
    { id: '1', type: 'Medical', amount: 'Rs. 500' },
    { id: '2', type: 'Resit', amount: 'Rs. 1000' },
    { id: '3', type: 'Update', amount: 'Rs. 300' },
  ];

  // Confirm Button Handler
  const handleConfirm = () => {
    Alert.alert(
      'Registration Submitted',

      `Registration Number: ${userRegNumber}\n\n` +
      `Selected Subjects:\n${selectedSubjects.join('\n')}\n\n` +
      `Exam Entry Type: ${examType}\n\n` +
      `Thank you! Your registration has been recorded.`,

      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Home'),
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>Student Record</Text>

      {/* Name */}
      <TextInput
        style={styles.input}
        placeholder="Student Name"
        value={name}
        onChangeText={setName}
      />

      {/* Registration Number (Readonly) */}
      <TextInput
        style={styles.input}
        value={userRegNumber}
        editable={false}
      />

      {/* Exam Type */}
      <TextInput
        style={styles.input}
        placeholder="Exam Type (Medical / Resit / Update)"
        value={examType}
        onChangeText={setExamType}
      />

      {/* Selected Subjects */}
      <Text style={styles.subtitle}>Selected Subjects</Text>

      {selectedSubjects.map((sub, index) => (
        <Text key={index} style={styles.subjectText}>
          • {sub}
        </Text>
      ))}

      {/* Payment Section */}
      <Text style={styles.subtitle}>Payment Details</Text>

      <FlatList
        data={payments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text>{item.type}</Text>
            <Text>{item.amount}</Text>
          </View>
        )}
      />

      {/* Confirm Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleConfirm}
      >
        <Text style={styles.buttonText}>Confirm</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#eef1f4',
    alignItems: 'center',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 18,
    marginVertical: 10,
    fontWeight: '600',
    alignSelf: 'flex-start',
  },

  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginVertical: 6,
    backgroundColor: '#fff',
  },

  subjectText: {
    width: '100%',
    fontSize: 16,
    marginVertical: 2,
  },

  listItem: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#fff',
    marginVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  button: {
    backgroundColor: '#ff9800',
    padding: 12,
    width: '100%',
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

});