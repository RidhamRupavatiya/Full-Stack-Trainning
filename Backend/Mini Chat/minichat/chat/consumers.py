import json
from channels.generic.websocket import AsyncWebsocketConsumer

# class MyConsumer(AsyncWebsocketConsumer):
    # async def connect(self):

    #     await self.accept()
    #     await self.send(text_data=json.dumps({"message" : "Connected!"}))

    # async def disconnect(self, close_code):
    #     # Handle WebSocket disconnect
    #     pass

    # # This method will be called when the consumer receives a message from WebSocket
    # async def receive(self, text_data):
    #     # text_data_json = json.loads(text_data)
    #     # message = text_data_json['message']

    #     # Send the message to WebSocket
    #     await self.send(text_data=json.dumps({
    #         'message': text_data
    #     }))



class MyConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_group_name = 'chat'

        # Join the chat group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        # Accept the WebSocket connection
        await self.accept()

    async def disconnect(self, close_code):
        # Leave the chat group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        # Receive the message from WebSocket
        text_data_json = json.loads(text_data)
        message = text_data_json['message']
        username = text_data_json['username']

        # Send message to the group (broadcast)
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'username': username
            }
        )

    # Receive message from the group
    async def chat_message(self, event):
        # Send message to WebSocket
        await self.send(text_data=json.dumps({
            'message': event['message'],
            'username': event['username']
        }))