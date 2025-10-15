import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Box, Button, Input, Stack, Text, Heading } from "@chakra-ui/react";
// import { useToast } from "/ui/use-toast";
const API_URL = "http://localhost:5000/api/auth";
 
export default function LoginForm({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
 
  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // for cookies
      body: JSON.stringify({ email, password }),
    });
 
    const data = await res.json();
    console.log("Login response:", data);
 
    if (data.success) {
      alert("Login successful!");
      // Navigate to dashboard or another page
      navigate("/applayout")
     
    } else {
      alert(data.message);
    }
  };
 
 
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minH="100vh"
      bg="gray.50"
      px={4}
      mx="auto"
    >
      <Box
        as="form"
        onSubmit={handleSubmit}
        bg="white"
        p={8}
        rounded="xl"
        shadow="lg"
        w="full"
        maxW="md"
        border="1px solid"
        borderColor="gray.200"
      >
        <Stack spacing={6}>
          <Stack textAlign="center">
            <Heading size="lg">Welcome Back 👋</Heading>
            <Text color="gray.600">
              Log in to access your dashboard
            </Text>
          </Stack>
 
          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
 
          {error && (
            <Text color="red.500" fontSize="sm">
              {error}
            </Text>
          )}
          {successMsg && (
            <Text color="green.500" fontSize="sm">
              {successMsg}
            </Text>
          )}
 
          <Button
            type="submit"
            colorScheme="blue"
            size="lg"
            isLoading={busy}
            loadingText="Logging in..."
          >
            Log in
          </Button>
 
          <Text textAlign="center" fontSize="sm" color="gray.600">
            Don’t have an account?{" "}
            <Link to="/" style={{ color: "#3182CE", fontWeight: 500 }}>
              Sign up
            </Link>
          </Text>
        </Stack>
      </Box>
    </Box>
  );
}