let authToken = null;

export const setLogAuthToken = (token) => {
  authToken = token;
};

export const Log = async (stack, level, packageName, message) => {
  try {
    const response = await fetch("http://4.224.186.213/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { "Authorization": `Bearer ${authToken}` } : {})
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });
    
    if (!response.ok) {
      const errText = await response.text();
      console.error("Logging Middleware: Failed to push logs to Test Server", errText);
    }
  } catch (error) {
    console.error("Logging Middleware: Error pushing logs:", error);
  }
};
