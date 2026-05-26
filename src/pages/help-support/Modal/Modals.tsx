"use client";

import {
  Box,
  Button,
  Dialog,
  DialogContent,
  TextField,
  Typography,
} from "@mui/material";
import moment from "moment";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  useFetchMessages,
  useReplyMessage,
} from "src/service/SupportTicketService";

type Props = {
  open: boolean;
  onClose: () => void;
  ticket: any;
};

const ViewModal = ({ open, onClose, ticket }: Props) => {
  const [message, setMessage] = useState("");

  const { data, refetch } = useFetchMessages(ticket?._id);
  const { mutate: sendReply, isPending } = useReplyMessage();

  const handleSend = () => {
    if (!message.trim()) return;

    sendReply(
      { ticketId: ticket._id, message },
      {
        onSuccess: (res: any) => {
          toast.success(res?.message || "Message sent");
          setMessage("");
          refetch(); // refresh chat
        },
        onError: () => {
          toast.error("Failed to send");
        },
      }
    );
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogContent>
        <Typography variant="h6" mb={2}>
          Ticket Chat
        </Typography>

        {/* Messages */}
        <Box
          sx={{
            maxHeight: 350,
            overflowY: "auto",
            mb: 2,
            p: 1,
            border: "1px solid #eee",
            borderRadius: 2,
          }}
        >
          {data?.data?.length ? (
            data.data.map((msg: any) => (
              <Box
                key={msg._id}
                sx={{
                  display: "flex",
                  justifyContent: msg.isAdmin ? "flex-end" : "flex-start",
                  mb: 2,
                }}
              >
                <Box
                  sx={{
                    background: msg.isAdmin ? "#e3f2fd" : "#f5f5f5",
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    maxWidth: "70%",
                  }}
                >
                  <Typography>{msg.message}</Typography>
                  <Typography fontSize={11} color="gray">
                    {moment(msg.createdAt).format("hh:mm A")}
                  </Typography>
                </Box>
              </Box>
            ))
          ) : (
            <Typography textAlign="center">No messages</Typography>
          )}
        </Box>

        {/* Input */}
        <Box display="flex" gap={2}>
          <TextField
            fullWidth
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Reply..."
          />
          <Button
            variant="contained"
            onClick={handleSend}
            disabled={isPending}
          >
            {isPending ? "Sending..." : "Send"}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ViewModal;