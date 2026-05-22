import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import FAB from './components/FAB';
import useCounter from './hooks/useCounter';


export default function App() {
  const { count, history, onIncrement, onReset, onConfirmReset } = useCounter(0);

  return (
    <View style={styles.container}>
      <Text style={styles.textHuge}>{count}</Text>

      {/* Historial del contador */}
      <View style={styles.historyContainer}>
        <Text style={styles.historyTitle}>Historial</Text>
        <ScrollView style={styles.historyScroll}>
          {history.map((value, index) => (
            <Text key={index} style={styles.historyItem}>
              {index === 0 ? 'Inicio' : `Cambio #${index}`}: {value}
            </Text>
          ))}
        </ScrollView>
      </View>

      {/* FAB izquierdo: Reset siempre con confirmación */}
      <FAB
        label="Reset"
        onPress={onConfirmReset}
        onLongPress={onConfirmReset}
        position="left"
        color="#FF3B30"
      />

      {/* FAB derecho: Incrementar con long press para confirmar reset */}
      <FAB
        label="+1"
        onPress={onIncrement}
        onLongPress={onConfirmReset}
        position="right"
        color="#007AFF"
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textHuge: {
    fontSize: 96,
    fontWeight: "bold",
    color: "#000",
  },
  historyContainer: {
    marginTop: 20,
    width: '80%',
    maxHeight: 200,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 12,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  historyScroll: {
    maxHeight: 150,
  },
  historyItem: {
    fontSize: 14,
    color: '#555',
    paddingVertical: 3,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
});
