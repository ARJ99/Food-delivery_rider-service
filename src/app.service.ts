import { Injectable } from '@nestjs/common';
import { Data } from './app.controller';
import { db } from './db/db';
import { dispatches } from './db/schema';

const RIDERS = ["Mike R.", "Dawyne J.", "Karen W."];

@Injectable()
export class AppService {
  async dispatchRider(data: Data) {
    const rider = RIDERS[Math.floor(Math.random() * RIDERS.length)];
    const [dispatch] = await db.insert(dispatches).values({
      orderId: data.orderId,
      customerName: data.customerName,
      item: data.item,
      riderStatus: "Dispatched"
    }).returning()

    console.log(`Dispatch saved with ID: ${dispatch.id}`);
    console.log(`Hey, ${data.customerName}! The Rider: ${rider} is on the way with your items ${data.item}`);
  }
}
