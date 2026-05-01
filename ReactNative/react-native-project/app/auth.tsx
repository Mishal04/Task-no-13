import { KeyboardAvoidingView, Platform, View , StyleSheet} from "react-native";
import { useRouter } from "expo-router";
import { Text, TextInput, Button, useTheme } from "react-native-paper";
import { useState } from "react";
import { useAuth } from "../lib/auth-context";

export default function AuthScreen (){

    const [isSignUp, setIsSignUp] = useState<boolean>(true);
    const[email, setEmail] = useState<string>("");
    const[Password, setPassword] = useState<string>("");
    const [error , setError] = useState<string | null>(null);

    const theme = useTheme();
    const Router = useRouter();

    const { signIn, signUp } = useAuth();

    const handleAuth = async () => {
        if (!email || !Password) {
            setError("Email and password are required.");
            return;
        }
        if (Password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setError(null);

        if (isSignUp) {  
            const error = await signUp(email, Password);
            if (error) {
                setError(error);
                return;
            }
        } else {
            const error = await signIn(email, Password);
            if (error) {
                setError(error);
                return;
            }
            Router.replace("/");
        }
    };   // ✔ FIXED missing brace

    const handleSwitchMode = () => {
        setIsSignUp((prev) => !prev);
    };

    return (
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <View style={styles.content}> 
            <Text style={styles.title} variant="headlineMedium">
              {isSignUp ? "Create Account" : "Welcome back!"}
            </Text>

            <TextInput  
              label="Email" 
              autoCapitalize="none" 
              keyboardType="email-address"
              placeholder="example@gmail.com"
              mode="outlined"
              style={styles.input}
              onChangeText={setEmail}
            />

            <TextInput  
              label="Password" 
              autoCapitalize="none"
              secureTextEntry
              mode="outlined"
              style={styles.input}
              onChangeText={setPassword}
            />

            {error && (
              <Text style={{ color: theme.colors.error, marginBottom: 16 }}>
                {error}
              </Text>
            )}

            <Button mode="contained" style={styles.button} onPress={handleAuth}>
              {isSignUp ? "Sign Up" : "Sign In"} 
            </Button>

            <Button 
              mode="text" 
              onPress={handleSwitchMode} 
              style={styles.switchModeButton}
            >
              {isSignUp ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
            </Button>
        </View>  
      </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: "#f5f5f5",
    },
    content:{
        flex: 1,
        padding: 16,
        justifyContent: "center",
    },
    title:{
       textAlign: "center",
       marginBottom: 24,
    },
    input:{
       marginBottom: 16,
    },
    button:{
       marginTop: 8,
    },
    switchModeButton:{
       marginTop: 16,
    }
});
