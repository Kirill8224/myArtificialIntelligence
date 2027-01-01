import { Card } from '@mui/material'
import { useSelector } from 'react-redux'
import type { RootState } from './store'
import './App.css'; // Import the centralized CSS file for styles

export const Chat = () => {
  const state = useSelector((rootState: RootState) => rootState.messageState)
  return (
    <div className="chat-messages">
      {state.chat.map((message, index) => (
        <div className="chat-turn" key={`${state.person[index]}-${index}`}>
          <Card className="user-message" elevation={0}>
            <span className="message-label">Вы</span>
            <p>{state.person[index]}</p>
          </Card>
          <Card className="assistant-message" elevation={0}>
            <span className="message-label">Чат</span>
            <p>{message}</p>
          </Card>
        </div>
      ))}
    </div>
  )
}