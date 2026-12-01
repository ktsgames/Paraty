import { StyleSheet } from "react-native";

const estilo = StyleSheet.create ({
     img: {
        width: 180,
        height: 140,
     },
     container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D3D3D3',
      
     },

     box: {
        borderRadius: 5,
        borderWidth: 2,
        backgroundColor: 'white',
        gap: 10,
        padding: 10,
        
     },

     textoparati: {
            textAlign: 'center',
        fontSize: 22,
     },

     texto: {
          textAlign: 'center',
        color: 'black'
     },

  
});

export default estilo;