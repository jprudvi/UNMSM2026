import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, FlatList, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import data from './data/women.json';
import CardWoman from './components/CardWoman.jsx';
//console.log(data);
export default function App() {
  //let count=0;
  const[count, setCount]=useState(0)
  const handlePress = () => {
  //count++;
  setCount(count+1);
  console.log(count);
};

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.container}>
      <Text>Desarrollo de Aplicaciones Móviles</Text>
      <Button onPress={handlePress} title="add one" />
      <Text>{count}</Text>

      <FlatList
      data={data}
      keyExtractor={item=> item.id}
      renderItem={({item}) =>
         <CardWoman woman={item} />
      }
      />
      <StatusBar style="auto" />
    </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageSize: {
    width: 100,
    height: 100,
  }
});
