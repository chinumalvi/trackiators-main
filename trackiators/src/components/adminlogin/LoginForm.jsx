import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Fieldset,
  Field,
  Input,
  Button,
  Stack,
  Box,
  Heading,
  Text,
} from "@chakra-ui/react";

const API_URL = "http://localhost:5000/api/auth";

export default function LoginForm({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, passwordhash: password }),
        credentials: "include", // include cookies if your backend sets them
      });

      const data = await res.json();
      console.log("Login response:", data);

      if (data.success) {
        // Save user info
        localStorage.setItem("currentUser", JSON.stringify(data.user));
        if (setUser) setUser(data.user);

        // redirect to dashboard or any route
        navigate("/dashboard");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Internal server error or backend not reachable");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minH="100vh" bg="gray.50" px={4} mx="auto">
      <Box as="form" onSubmit={handleSubmit} bg="white" p={8} rounded="xl" shadow="lg" w="full" maxW="md" border="1px solid" borderColor="gray.200">
        <Stack spacing={6}>
          <Stack textAlign="center">
            <Heading size="lg">Welcome Back 👋</Heading>
            <Text color="gray.600">Please log in to continue to your dashboard</Text>
          </Stack>

          <Fieldset.Root size="lg">
            <Fieldset.Content>
              <Field.Root>
                <Field.Label>Email</Field.Label>
                <Input
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                />
              </Field.Root>

              <Field.Root>
                <Field.Label>Password</Field.Label>
                <Input
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                />
              </Field.Root>

              {error && <Text color="red.500" fontSize="sm" mt={2}>{error}</Text>}
            </Fieldset.Content>
          </Fieldset.Root>

          <Button type="submit" colorScheme="blue" size="lg" isLoading={busy} loadingText="Logging in…">
            Log in
          </Button>

          <Text textAlign="center" fontSize="sm" color="gray.600">
            Don’t have an account?{" "}
            <Link to="/signup" style={{ color: "#3182CE", fontWeight: 500 }}>Sign up</Link>
          </Text>
        </Stack>
      </Box>
    </Box>
  );
}
