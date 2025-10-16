import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function App() {

  //stores all the lines the loop is going to make use of
  const [output,setOutput] = useState<string[]>([]);
  const numbers: number[]= [2,4,6,8,10];

  //forloop
  const runFor = () : void => {
    const Lines : string[] = [];
    for(let i = 0 ; i<numbers.length;i++)
    //what must happen when the loop runs
    {Lines.push(`for : i=${i} -> ${numbers[i]}
    }`)}
    setOutput(Lines);

  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Loops🔁</Text>
      
      <View>
        

      <Button title='Star Loop' onPress={runFor}/>
        {output.length === 0? (
          <Text>Output will appear here</Text>
        ) : (output.map((line,i)=> <Text key={i}>{line}</Text>))
        }
        
        
      
      
      
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60,
  },

  heading:{
    fontSize:30,
    fontWeight: "bold",

  }
});
