import { HumiditySensor } from './entities/humidity-sensor.entity';
import { CreateHumiditySensorDto } from './dto/create-humidity-sensor.dto';
import { UpdateHumiditySensorDto } from './dto/update-humidity-sensor.dto';
export declare class HumiditySensorsService {
    private sensors;
    create(createSensorDto: CreateHumiditySensorDto): HumiditySensor;
    findAll(): HumiditySensor[];
    findOne(id: string): HumiditySensor;
    update(id: string, updateSensorDto: UpdateHumiditySensorDto): HumiditySensor;
    remove(id: string): void;
}
