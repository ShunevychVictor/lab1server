import { TemperatureSensorsService } from './temperature-sensors.service';
import { CreateTemperatureSensorDto } from './dto/create-temperature-sensor.dto';
import { UpdateTemperatureSensorDto } from './dto/update-temperature-sensor.dto';
export declare class TemperatureSensorsController {
    private readonly sensorsService;
    constructor(sensorsService: TemperatureSensorsService);
    create(createSensorDto: CreateTemperatureSensorDto): import("./entities/temperature-sensor.entity").TemperatureSensor;
    findAll(): import("./entities/temperature-sensor.entity").TemperatureSensor[];
    findOne(id: string): import("./entities/temperature-sensor.entity").TemperatureSensor;
    update(id: string, updateSensorDto: UpdateTemperatureSensorDto): import("./entities/temperature-sensor.entity").TemperatureSensor;
    remove(id: string): void;
}
