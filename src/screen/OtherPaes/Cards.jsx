import React from 'react';
import { ImageBackground, Text, TouchableOpacity, View } from 'react-native';

import { moderateScale, ScaledSheet } from 'react-native-size-matters';

import { deviceHeight, deviceWidth } from '../Dimensions';

export default function Cards({ name, image, navigation }) {
  return (
    <>
      <TouchableOpacity
        style={styles.backgrondImageConainer}
        onPress={() => navigation.navigate('Details', { name })}
      >
        <ImageBackground
          source={image}
          style={styles.backgrondImage}
          imageStyle={styles.imagestyle}
        />
        <View style={styles.nameContainer}>
          <Text style={styles.nameText}>{name}</Text>
        </View>
      </TouchableOpacity>
    </>
  );
}

const styles = ScaledSheet.create({
  backgrondImageConainer: {
    marginHorizontal: '10@ms',
  },
  backgrondImage: {
    height: deviceHeight / 5,
    width: deviceWidth / 2 - 55,
  },
  imagestyle: {
    borderRadius: moderateScale(16),
  },
  nameText: {
    fontSize: '24@ms',
    width: '100%',
    height: '100%',
    textAlign: 'center',
    textAlignVertical: 'center',
    color: '#FFFFF0',
  },
  nameContainer: {
    position: 'absolute',
    height: '100%',
    width: '100%',
  },
});
