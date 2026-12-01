import React from 'react';
import {View, Text} from 'react-native';
import { Stack } from 'expo-router';


export default function App() {
  return (
     <Stack>
      <Stack.Screen name='Inicio' options={{ title: 'Inicio'}}/>
     </Stack>
  )
}