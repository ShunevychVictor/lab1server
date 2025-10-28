import { HumiditySensorsService } from './humidity-sensors.service';
import { CreateHumiditySensorDto } from './dto/create-humidity-sensor.dto';
import { UpdateHumiditySensorDto } from './dto/update-humidity-sensor.dto';
export declare class HumiditySensorsController {
    private readonly humiditySensorsService;
    constructor(humiditySensorsService: HumiditySensorsService);
    create(createSensorDto: CreateHumiditySensorDto): import("./entities/humidity-sensor.entity").HumiditySensor;
    findAll(): import("./entities/humidity-sensor.entity").HumiditySensor[];
    findOne(id: string): import("./entities/humidity-sensor.entity").HumiditySensor;
    update(id: string, updateSensorDto: UpdateHumiditySensorDto): import("./entities/humidity-sensor.entity").HumiditySensor;
    remove(id: string): void;
}
