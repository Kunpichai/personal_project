import app from "./app.js"
import shutdownUtil from "./utils/shutdown.util.js"

const PORT = process.env.PORT

app.listen(PORT,()=>(console.log(`sever run port : http://localhost:${PORT}`)))

process.on('SIGINT', () => shutdown('SIGINT'));   // Ctrl+C
process.on('SIGTERM', () => shutdown('SIGTERM')); // kill command or Docker stop
// Catch unhandled errors
process.on("uncaughtException", ()=>  shutdown('uncaughtException'))
process.on("unhandledRejection", ()=> shutdown('unhandledRejection'))