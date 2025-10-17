import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  Button,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import * as Speech from 'expo-speech';
import { Header } from 'react-native-elements';
import micImg from './micImg.png'

export default class App extends React.Component {
  constructor() {
    super();
    this.state = {
      name: '',
    };
  }

  speak = () => {
    var thingToSay = this.state.name;

    this.state.name === ''
      ? Alert.alert('Please Enter a word')
      : Speech.speak(thingToSay);
  };

  render() {
    return (
      <View style={styles.textContainer1}>
        <Header
         backgroundColor={'#B1ADE8'}
            centerComponent={{
              text: 'Text to Speech Converter',
              style: { colour: '#FFFFFF', fontSize: 15, fontWeight : 'bold'},
            }}
        />

        <Image
          style={styles.imageIcon}
          source={require('./micImg.png')}  
        />

        <Text style={styles.text2}> Enter The Word </Text>
        <TextInput
          style={styles.inputBox}
          onChangeText={(text) => {
            this.setState({ name: text });
          }}
          value={this.state.name}
        />

        <View>
          <TouchableOpacity style={styles.button} onPress={this.speak}>
            <Text style={styles.text2}> Click To Hear The Speech </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  inputBox: {
    marginTop: 20,
    width: '80%',
    alignSelf: 'center',
    height: 40,
    textAlign: 'center',
    borderWidth: 4,
    outline: 'none',
  },
  textContainer1: {
    backgroundColor: '#E4CCEB',
    flex: 1,
    justifyContent: 'center',
  },

  text2: {
    color: 'black',
    fontSize: 20,
    textAlign: 'center',
    fontStyle: 'bold',
    alignSelf: 'center',
    fontWeight: 'bold',
  },

  button: {
    padding: 20,
    fontSize: 20,
    textAlign: 'center',
    backgroundColor: '#B1ADE8',
    marginTop: 80,
    borderRadius: 50,
    width: '80%',
    alignSelf: 'center',
    height: 80,
  },
  imageIcon: {
    width: 200,
    height: 150,
    marginLeft: 0,
    marginTop: 10,
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
