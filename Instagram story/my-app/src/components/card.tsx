import {ScrollView, View, Text, Image, Button, StyleSheet, } from 'react-native'
import React from 'react';

type Props = {
    imageUrl: string,
    ntext: string,
}

export default function Story({imageUrl, ntext}:Props){
    return(
      <View style={design.columnContainer}>
  <Image 
  style={design.img} 
  source={{ uri: imageUrl }} />   

<Text 
className='text-fuchsia-400' 
style={design.nametxt}> {ntext}</Text> 
            
      </View>
    )
}

const design= StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
    },
    img:{
       height:80,
       width: 80,
       borderRadius:100,
       borderColor: '#ff5ec7',
       borderWidth: 5,
       padding:7
    }, 
    nametxt:{
        padding:3,
      fontSize:14,
       color: '#000000',
       textAlign:'center',
    },
    columnContainer:{ 
    flex: 1,
    flexDirection:'column',
    marginHorizontal:10,
    marginVertical:10,
    justifyContent:"center",

    }
},
)