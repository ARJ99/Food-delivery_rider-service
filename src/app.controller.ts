import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { EventPattern, Payload } from '@nestjs/microservices';

export class Data{
  orderId:string;
  customerName:string;
  item:string;
  quantity:number;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @EventPattern("order_ready")
  async handleOrderReady(@Payload() data:Data){
    console.log("Rider received dispatch for order. ID: "+ data.orderId);

    await this.appService.dispatchRider(data);
  }
}
