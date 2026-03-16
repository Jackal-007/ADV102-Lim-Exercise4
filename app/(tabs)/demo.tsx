import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// Define a flexible type for our objects
interface DemoObject {
  name: string;
  date: Date;
  nested: {
    value: string;
    number: number;
  };
  array: number[];
  active: boolean;
  newProperty?: string; // Optional property
}

export default function DemoScreen() {
  // State for original object - user can edit these
  const [originalName, setOriginalName] = useState('Original Object');
  const [originalNestedValue, setOriginalNestedValue] = useState('This is nested');
  const [originalNestedNumber, setOriginalNestedNumber] = useState('42');
  const [originalArray, setOriginalArray] = useState('1, 2, 3');
  const [originalActive, setOriginalActive] = useState(true);

  // State for cloned object
  const [clonedObject, setClonedObject] = useState<DemoObject | null>(null);
  
  // State for modified clone (after user edits the clone)
  const [modifiedClone, setModifiedClone] = useState<DemoObject | null>(null);

  // State for editing the clone
  const [cloneName, setCloneName] = useState('');
  const [cloneNestedValue, setCloneNestedValue] = useState('');
  const [cloneNestedNumber, setCloneNestedNumber] = useState('');
  const [cloneArray, setCloneArray] = useState('');
  const [cloneActive, setCloneActive] = useState(true);
  const [cloneNewProperty, setCloneNewProperty] = useState('');

  // Function to create a clone from current original values
  const createClone = () => {
    // Parse array from string
    const arrayValues = originalArray.split(',').map(item => {
      const num = parseInt(item.trim());
      return isNaN(num) ? 0 : num;
    });
    
    // Create original object from current input values
    const currentOriginal: DemoObject = {
      name: originalName,
      date: new Date(),
      nested: {
        value: originalNestedValue,
        number: parseInt(originalNestedNumber) || 0
      },
      array: arrayValues,
      active: originalActive
    };

    // Create a deep copy using structuredClone
    const clone = structuredClone(currentOriginal);
    setClonedObject(clone);
    
    // Pre-fill clone edit fields with the cloned values
    setCloneName(clone.name);
    setCloneNestedValue(clone.nested.value);
    setCloneNestedNumber(clone.nested.number.toString());
    setCloneArray(clone.array.join(', '));
    setCloneActive(clone.active);
    setCloneNewProperty('');
    
    Alert.alert('Success!', 'Object has been cloned. Now you can modify the clone independently.');
  };

  // Function to apply modifications to the clone
  const modifyClone = () => {
    if (!clonedObject) {
      Alert.alert('Error', 'Please create a clone first');
      return;
    }

    // Parse array from string
    const arrayValues = cloneArray.split(',').map(item => {
      const num = parseInt(item.trim());
      return isNaN(num) ? 0 : num;
    });
    
    // Create modified version based on user input
    const modified: DemoObject = {
      name: cloneName,
      date: clonedObject.date, // Keep original clone's date
      nested: {
        value: cloneNestedValue,
        number: parseInt(cloneNestedNumber) || 0
      },
      array: arrayValues,
      active: cloneActive
    };

    // Add new property if user entered something
    if (cloneNewProperty.trim()) {
      modified.newProperty = cloneNewProperty;
    }

    setModifiedClone(modified);
    
    Alert.alert('Modified!', 'The clone has been updated with your changes.');
  };

  // Function to reset everything
  const reset = () => {
    setOriginalName('Original Object');
    setOriginalNestedValue('This is nested');
    setOriginalNestedNumber('42');
    setOriginalArray('1, 2, 3');
    setOriginalActive(true);
    setClonedObject(null);
    setModifiedClone(null);
    setCloneName('');
    setCloneNestedValue('');
    setCloneNestedNumber('');
    setCloneArray('');
    setCloneActive(true);
    setCloneNewProperty('');
  };

  // Helper to format date
  const formatDate = (date: Date) => {
    return date.toLocaleTimeString();
  };

  // Helper to display object
  const displayObject = (obj: DemoObject | null, title: string, backgroundColor: string) => {
    if (!obj) return null;
    
    return (
      <View style={[styles.objectCard, { borderLeftColor: backgroundColor }]}>
        <Text style={styles.objectTitle}>{title}</Text>
        <Text style={styles.objectProp}>name: {obj.name}</Text>
        <Text style={styles.objectProp}>date: {formatDate(obj.date)}</Text>
        <Text style={styles.objectProp}>nested.value: {obj.nested.value}</Text>
        <Text style={styles.objectProp}>nested.number: {obj.nested.number}</Text>
        <Text style={styles.objectProp}>array: [{obj.array.join(', ')}]</Text>
        <Text style={styles.objectProp}>active: {obj.active.toString()}</Text>
        {obj.newProperty && (
          <Text style={styles.objectProp}>newProperty: {obj.newProperty}</Text>
        )}
      </View>
    );
  };

  // Create current original object for display
  const currentOriginal: DemoObject = {
    name: originalName,
    date: new Date(),
    nested: {
      value: originalNestedValue,
      number: parseInt(originalNestedNumber) || 0
    },
    array: originalArray.split(',').map(item => {
      const num = parseInt(item.trim());
      return isNaN(num) ? 0 : num;
    }),
    active: originalActive
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>structuredClone Demo</Text>
        <Text style={styles.headerSubtitle}>Edit values and see how clone stays independent</Text>
      </View>

      {/* EDIT ORIGINAL OBJECT SECTION */}
      <View style={styles.editSection}>
        <Text style={styles.sectionTitle}>✏️ EDIT ORIGINAL OBJECT</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            value={originalName}
            onChangeText={setOriginalName}
            placeholder="Enter name"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nested Value:</Text>
          <TextInput
            style={styles.input}
            value={originalNestedValue}
            onChangeText={setOriginalNestedValue}
            placeholder="Enter nested value"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nested Number:</Text>
          <TextInput
            style={styles.input}
            value={originalNestedNumber}
            onChangeText={setOriginalNestedNumber}
            placeholder="Enter number"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Array (comma separated):</Text>
          <TextInput
            style={styles.input}
            value={originalArray}
            onChangeText={setOriginalArray}
            placeholder="e.g. 1, 2, 3"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Active:</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity 
              style={[styles.smallButton, originalActive && styles.activeButton]}
              onPress={() => setOriginalActive(true)}
            >
              <Text style={styles.smallButtonText}>True</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.smallButton, !originalActive && styles.inactiveButton]}
              onPress={() => setOriginalActive(false)}
            >
              <Text style={styles.smallButtonText}>False</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Display Original Object */}
      {displayObject(currentOriginal, '🔵 ORIGINAL OBJECT (current values)', '#007AFF')}

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, styles.primaryButton]} onPress={createClone}>
          <Text style={styles.buttonText}>1. Create Clone from Original</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={reset}>
          <Text style={styles.buttonText}>Reset All</Text>
        </TouchableOpacity>
      </View>

      {/* EDIT CLONE SECTION (only shows if clone exists) */}
      {clonedObject && (
        <>
          <View style={styles.editSection}>
            <Text style={styles.sectionTitle}>✏️ EDIT THE CLONE</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Clone Name:</Text>
              <TextInput
                style={styles.input}
                value={cloneName}
                onChangeText={setCloneName}
                placeholder="Enter clone name"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Clone Nested Value:</Text>
              <TextInput
                style={styles.input}
                value={cloneNestedValue}
                onChangeText={setCloneNestedValue}
                placeholder="Enter nested value"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Clone Nested Number:</Text>
              <TextInput
                style={styles.input}
                value={cloneNestedNumber}
                onChangeText={setCloneNestedNumber}
                placeholder="Enter number"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Clone Array:</Text>
              <TextInput
                style={styles.input}
                value={cloneArray}
                onChangeText={setCloneArray}
                placeholder="e.g. 1, 2, 3"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Clone Active:</Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity 
                  style={[styles.smallButton, cloneActive && styles.activeButton]}
                  onPress={() => setCloneActive(true)}
                >
                  <Text style={styles.smallButtonText}>True</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.smallButton, !cloneActive && styles.inactiveButton]}
                  onPress={() => setCloneActive(false)}
                >
                  <Text style={styles.smallButtonText}>False</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>New Property (optional):</Text>
              <TextInput
                style={styles.input}
                value={cloneNewProperty}
                onChangeText={setCloneNewProperty}
                placeholder="Add a new property"
              />
            </View>

            <TouchableOpacity 
              style={[styles.button, styles.secondaryButton]} 
              onPress={modifyClone}
            >
              <Text style={styles.buttonText}>2. Apply Changes to Clone</Text>
            </TouchableOpacity>
          </View>

          {/* Display Cloned Object */}
          {displayObject(clonedObject, '🟢 CLONED OBJECT (unchanged)', '#34C759')}

          {/* Display Modified Clone */}
          {displayObject(modifiedClone, '🟠 MODIFIED CLONE (your edited version)', '#FF3B30')}
        </>
      )}

      {/* Explanation */}
      <View style={styles.explanationCard}>
        <Text style={styles.explanationTitle}>📝 How to use this demo:</Text>
        <Text style={styles.explanationText}>
          1. Edit the "Original Object" values however you want{'\n\n'}
          2. Click "Create Clone" - this uses structuredClone to make an independent copy{'\n\n'}
          3. Now edit the clone values in the "EDIT THE CLONE" section{'\n\n'}
          4. Click "Apply Changes to Clone" to see your modified version{'\n\n'}
          5. Notice the original object stays exactly as you left it - that's structuredClone working!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  editSection: {
    backgroundColor: 'white',
    margin: 15,
    marginBottom: 5,
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFA500',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#FFA500',
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    fontSize: 14,
    backgroundColor: '#f9f9f9',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  smallButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
    backgroundColor: '#e0e0e0',
    marginRight: 10,
  },
  activeButton: {
    backgroundColor: '#34C759',
  },
  inactiveButton: {
    backgroundColor: '#FF3B30',
  },
  smallButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  objectCard: {
    backgroundColor: 'white',
    margin: 15,
    marginBottom: 5,
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
  },
  objectTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  objectProp: {
    fontSize: 14,
    marginBottom: 4,
    color: '#666',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    flexWrap: 'wrap',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
    minWidth: 150,
    alignItems: 'center',
    margin: 5,
  },
  primaryButton: {
    backgroundColor: '#007AFF',
  },
  secondaryButton: {
    backgroundColor: '#34C759',
    marginTop: 10,
  },
  resetButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
  explanationCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    marginTop: 10,
  },
  explanationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#666',
  },
});