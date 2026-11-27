    import { Controller, Get, Param, Query, Inject } from 
'@nestjs/common'; 
import { ClientProxy } from '@nestjs/microservices'; 
import { firstValueFrom } from 'rxjs'; 
    @Controller('destinasi') 
export class DestinasiController { 
    constructor(@Inject('DESTINASI_SERVICE') private client: 
ClientProxy) {} 
    @Get() 
async findAll(@Query('kategori') kategori?: string) { 
    return firstValueFrom(this.client.send('destinasi.findAll', { 
kategori })); 
} 
    @Get(':id') 
async findOne(@Param('id') id: number) { 
    return firstValueFrom(this.client.send('destinasi.findOne', 
id)); 
    } 
} 
