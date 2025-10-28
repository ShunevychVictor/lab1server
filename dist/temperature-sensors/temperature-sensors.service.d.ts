import { TemperatureSensor } from '../temperature-sensors/entities/temperature-sensor.entity';
import { CreateTemperatureSensorDto } from '../temperature-sensors/dto/create-temperature-sensor.dto';
import { UpdateTemperatureSensorDto } from '../temperature-sensors/dto/update-temperature-sensor.dto';
export declare class TemperatureSensorsService {
    private sensors;
    create(createSensorDto: CreateTemperatureSensorDto): TemperatureSensor;
    findAll(): TemperatureSensor[];
    findOne(id: string): TemperatureSensor;
    update(id: string, updateSensorDto: UpdateTemperatureSensorDto): TemperatureSensor;
    remove(id: string): void;
}
