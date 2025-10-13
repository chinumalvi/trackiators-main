import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // import useNavigate
import {
  Box,
  Button,
  Input,
  Stack,
  Text,
  Heading,
} from "@chakra-ui/react";

const API_URL = "http://localhost:5000/api/auth";

export default function SignupForm({ setUser, isFirstUser = false }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  const navigate = useNavigate(); // initialize navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          userName: username,
          email: email || undefined,
          passwordhash: password,
          role,
        }),
      });

      const data = await res.json();
      console.log("data---", data);

      if (data?.success) {
        setSuccessMsg(data.message || "User created successfully.");

        if (data.user) {
          localStorage.setItem("currentUser", JSON.stringify(data.user));
          if (setUser) setUser(data.user);
        }

        // ✅ Redirect to login page after signup
        navigate("/login");
      } else {
        setError(data?.message || "Failed to create user");
      }
    } catch (err) {
      console.error("Register error:", err);
      setError(err.response?.data?.message || "Internal server error");
    } finally {
      setBusy(false);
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
            <Heading size="lg">
              {isFirstUser ? "Create Admin Account 👑" : "Create an Account ✨"}
            </Heading>
            <Text color="gray.600">
              {isFirstUser
                ? "Set up your first admin user"
                : "Fill in the details below to sign up"}
            </Text>
          </Stack>

          <Input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <Input
            placeholder="Email (optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
          />
          <Input
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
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
            loadingText="Creating..."
          >
            Create Account
          </Button>

          {!isFirstUser && (
            <Text textAlign="center" fontSize="sm" color="gray.600">
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#3182CE", fontWeight: 500 }}>
                Log in
              </Link>
            </Text>
          )}
        </Stack>
      </Box>
    </Box>
  );
}
